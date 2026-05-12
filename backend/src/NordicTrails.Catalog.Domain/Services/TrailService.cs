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
        await using var fileBytes = request.GpxFile.OpenReadStream(); 
        string gpxFileName = request.GpxFile.FileName;
        
        //adding gpx
        string uniqueId = Guid.NewGuid().ToString() + gpxFileName; 
        await blobTrailRepo.WriteBlobAsync(fileBytes, uniqueId, "gpx");
        
        //adding pictures 
        //TODO adding check which file it is en convert je jpg if it's other file type: magick?net library?
        var picturesIds = await WritePicturesToBlob(request.Pictures);

        var trailModel = request.MapToModel();
        trailModel.GpxBlobName = uniqueId;
        trailModel.PicturesBlobNames = picturesIds;
        trailModel.CreatedByUserId = currentUserId;
        
        //GetAccurateLocation with api
        var location = await apiService.GetAccurateLocationByCoordinates(request.Latitude, request.Longitude);
        if (location == null) Console.Write("Location api down or something else happened."); 
        //TODO naar cosmos of andere logging doen? Voor dev om dingen op te vangen
        //TODO Terugdraaien creation of trail? 
        
        trailModel.StartingPointLocation =  location;

        //upload to sql db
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

    public async Task<List<TrailResponseContract>?> GetAllTrailsPaginated(int page, int pageSize, string? searchQuery)
    {
        return (await sqlTrailRepo.GetAllTrailsPaginatedAsync(page, pageSize, searchQuery))?.Select(tr => tr.MapToResponseContract()).ToList();
    }

    public async Task<TrailResponseContract?> UpdateTrailInformation(int trailId, TrailUpdateRequestContract request)
    {
        return (await sqlTrailRepo.UpdateTrail(trailId, request.AsModel()))?.MapToResponseContract();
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

    private async Task<List<string>> WritePicturesToBlob(List<IFormFile>? pictures)
    {
        try
        {
            if (pictures == null) return [];
            var pictureStreams = new Dictionary<string, Stream>(); //key is fileName
            foreach (var picture in pictures)
                pictureStreams.Add(Guid.NewGuid().ToString() + picture.FileName, picture.OpenReadStream());

            var pictureIds = await blobTrailRepo.WriteMultipleBlobsAsync(pictureStreams, "fotos");
            return pictureIds;
        }
        catch (Exception e)
        {
            return [];
            //TODO write to cosmos if something went wrong or block the creation of file and delete trail?
        }

    }
    
    
}
