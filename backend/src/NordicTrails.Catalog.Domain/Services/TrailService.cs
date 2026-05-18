using System.Diagnostics.CodeAnalysis;
using Microsoft.AspNetCore.Http;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Mapping;

using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Model;
namespace NordicTrails.Catalog.Domain.Services;

public class TrailService(IBlobTrailRepository blobTrailRepo, ISqlTrailRepository sqlTrailRepo, IExternalApiService apiService) : ITrailService
{
    public async Task<TrailResponseContract?> CreateTrailAsync(TrailRequestContract request, string? currentUserId)
    {
        string uniqueGpxId = $"{Guid.NewGuid()}{request.GpxFile.FileName}";

        await blobTrailRepo.WriteBlobAsync(request.GpxFile, uniqueGpxId, "gpx");

        List<string> pictureIds = await WritePicturesToBlob(request.Pictures);

        var location = await apiService
            .GetAccurateLocationByCoordinates(request.Latitude, request.Longitude);

        var trailModel = request.MapToModel();
        trailModel.GpxBlobName = uniqueGpxId;
        trailModel.PicturesBlobNames = pictureIds;
        trailModel.CreatedByUserId = currentUserId;
        trailModel.StartingPointLocation = location ?? "";

        var result = await sqlTrailRepo.CreateTrailAsync(trailModel);
        return result.MapToResponseContract();
    }

    public async Task<TrailResponseContract?> GetTrailByIdAsync(int id)
    {
        var trail = await sqlTrailRepo.GetTrailByIdAsync(id);
        if (trail == null) return null;
        var trailResponse = trail.MapToResponseContract();

        var weather = await apiService.GetWeatherStats(trail.Latitude, trail.Longitude);
        if (weather == null) return trailResponse;
        
        var weatherResponse = weather.AsResponseContract();
        trailResponse.WeatherStats = weatherResponse;
        
        return trailResponse;
    }

   

    public async Task<CampingSpotResponseContract?> CreateCampingSpot(int trailId, CampingSpotRequestContract request)
    {
        var trail =  await sqlTrailRepo.GetTrailByIdAsync(trailId);
        if (trail == null) return null;
        try
        {
            var picturesDict = await WritePicturesToBlob(request.Pictures);
            var modelCampingSpot = request.AsModel();
            modelCampingSpot.PhotoIds = picturesDict;
            var result = await sqlTrailRepo.CreateCampingspotAsync(modelCampingSpot, trailId);
            return result.AsContract();
            //TODO rollback somehow implementing here?
        }
        catch (Exception e) //TODO als aanmaak sql of blob niet werkt!
        {
            return null;
        }
    }

  

    public async Task<byte[]> GetBlobPictureAsync(string fileName)
    {
        return await blobTrailRepo.ReadBlobAsync(fileName, "fotos");
    }

    public async Task<TrailResponseContract?> AddPicturesToTrail(int trailId, List<IFormFile> pictures)
    {
       var pictureIds = await WritePicturesToBlob(pictures);
       if( pictureIds is null || !pictureIds.Any()) return null;
       
       var result = await sqlTrailRepo.AddPicturesToTrail(trailId, pictureIds);
       return result.MapToResponseContract();
    }

    public async Task<CampingSpotResponseContract?> AddPicturesToCampingSpot(int campingSpotId, List<IFormFile> pictures)
    {
       var pictureIds = await WritePicturesToBlob(pictures);
       if( pictureIds is null || !pictureIds.Any()) return null;
       var result = await sqlTrailRepo.AddPicturesToCampingspot(campingSpotId, pictureIds);
       return result.AsContract();
    }

    public async Task<bool> DeleteTrail(int trailId)
    {
        var trail = await sqlTrailRepo.GetTrailByIdAsync(trailId);
        if (trail == null) return false;
        
        bool trailSuccessfullyDeleted = await sqlTrailRepo.DeleteTrail(trailId);
        if (!trailSuccessfullyDeleted) return false;
        
        //happens only if trail was succesfully deleted
        var deletePicturesTask = blobTrailRepo.DeletePictures(trail.PicturesBlobNames, "fotos");
        var deleteGpxTask = blobTrailRepo.DeleteGpxFile(trail.GpxBlobName);
    
        await Task.WhenAll(deletePicturesTask, deleteGpxTask);
    
        return deletePicturesTask.Result && deleteGpxTask.Result;
    }

    public async Task<bool> DeleteCampingSpot(int campingspotId)
    {
        var campingspot =  await sqlTrailRepo.GetCampingSpotByIdAsync(campingspotId);
        if (campingspot is null) return false;
        
        bool trailSuccessfullyDeleted = await sqlTrailRepo.DeleteCampingspot(campingspotId);
        if (!trailSuccessfullyDeleted) return false;
        
        var deletePicturesSuccessful = await blobTrailRepo.DeletePictures(campingspot.PhotoIds, "fotos");
        return deletePicturesSuccessful;
    }
    

    public async Task<List<TrailResponseContract>?> GetAllTrailsPaginated(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance,
        string? level)
    {
        return (await sqlTrailRepo.GetAllTrailsPaginatedAsync(page, pageSize, searchQuery, minDistance, maxDistance, level))?.Select(tr => tr.MapToResponseContract()).ToList();
    }

    public async Task<TrailResponseContract?> UpdateTrailInformation(UpdateTrailRequestContract request)
    {
        return (await sqlTrailRepo.UpdateTrail(request.AsModel()))?.MapToResponseContract();
    }

    public async Task<CampingSpotResponseContract?> UpdateCampingSpotById(int campingSpotId, CampingSpotUpdateRequestContract request)
    {
        return (await sqlTrailRepo.UpdateCampingSpotByIdAsync(campingSpotId, request.AsModel()))?.AsContract();
    }

    public async Task<bool> SaveTrailAsUserAsync(string userId, int trailId)
    {
        try
        {
            return (await sqlTrailRepo.SaveTrailAsUserAsync(trailId, userId));
        }
        catch  //gericht exceptie opvangen?
        {
            return false;
        }
       
    }

    public async Task<List<Trail>?> GetSavedTrailsAsync(string userId)
    {
       return await sqlTrailRepo.GetSavedTrailsAsync(userId);
    }

    public async Task<bool> DeleteSavedTrailFromUserAsync(int trailId, string userId)
    {
        return await sqlTrailRepo.DeleteSavedTrailFromUserAsync(trailId, userId);
    }

    public async Task<List<CampingSpotResponseContract>?> GetAllCampingspots()
    {
        return (await sqlTrailRepo.GetAllCampingspots())?.Select(x => x.AsContract()).ToList();
    }

    public async Task<bool?> AddCampingspotToTrail(int trailId, int campingspotId)
    {
        return await sqlTrailRepo.AddCampingspotToTrail(trailId, campingspotId);
    }

    public async Task<CampingSpot?> GetCampingSpotById(int campingSpotId)
    {
        return await sqlTrailRepo.GetCampingSpotByIdAsync(campingSpotId);
    }

    private async Task<List<string>> WritePicturesToBlob(List<IFormFile>? pictures)
    {
        try
        {
            var pictureIds = await blobTrailRepo.WriteMultipleBlobsAsync(pictures,"fotos");
            return pictureIds;
        }
        catch (Exception e)
        {
            return [];
            //TODO write to cosmos if something went wrong or block the creation of file and delete trail?
        }

    }
    
    
}
