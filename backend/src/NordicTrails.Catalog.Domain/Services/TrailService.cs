using System.Diagnostics.CodeAnalysis;
using Microsoft.AspNetCore.Http;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Mapping;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Model;
using OneOf;

namespace NordicTrails.Catalog.Domain.Services;

public class TrailService(IBlobTrailRepository blobTrailRepo, ISqlTrailRepository sqlTrailRepo, IExternalApiService apiService) : ITrailService
{
    public async Task<OneOf<TrailResponseContract, BlobError, DatabaseError>> CreateTrailAsync(TrailRequestContract request, string? currentUserId)
    {
        string uniqueGpxId = $"{Guid.NewGuid()}{request.GpxFile.FileName}";

        var gpxResult = await blobTrailRepo.WriteBlobAsync(request.GpxFile, uniqueGpxId, "gpx");
        if (!gpxResult) return new BlobError("WriteGpx", "GPX upload mislukt.");

        var pictureResult = await WritePicturesToBlob(request.Pictures);
        if (pictureResult.IsT1)
        {
            _ = blobTrailRepo.DeleteGpxFile(uniqueGpxId); //opruimen gpx voor we bloberror returnen
            return pictureResult.AsT1;
        }
        
        var pictureIds = pictureResult.AsT0;
        var location = await apiService
            .GetAccurateLocationByCoordinates(request.Latitude, request.Longitude);

        var trailModel = request.MapToModel();
        trailModel.GpxBlobName = uniqueGpxId;
        trailModel.PicturesBlobNames = pictureIds;
        trailModel.CreatedByUserId = currentUserId;
        trailModel.StartingPointLocation = location ?? "";

        var dbResult = await sqlTrailRepo.CreateTrailAsync(trailModel);

        return dbResult.Match<OneOf<TrailResponseContract, BlobError, DatabaseError>>(
            trail => trail.MapToResponseContract(),
            dbError =>
            {
                // Rollback: blobs al geüpload, SQL gefaald dus opruimen alles
                _ = Task.WhenAll(
                    blobTrailRepo.DeletePictures(pictureIds, "fotos"),
                    blobTrailRepo.DeleteGpxFile(uniqueGpxId)
                );
                return dbError;
            }
        );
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
            modelCampingSpot.PhotoIds = picturesDict.AsT0;
            var result = await sqlTrailRepo.CreateCampingspotAsync(modelCampingSpot, trailId);
            return result.AsContract();
            //TODO rollback somehow implementing here?
        }
        catch (Exception e) //TODO als aanmaak sql of blob niet werkt!
        {
            return null;
        }
    }
    
    

    public async Task<OneOf<TrailDeleted, TrailDeletionFailedError, BlobCleanupFailed, TrailNotFoundError>> DeleteTrail(int trailId)
    {
        var trail = await sqlTrailRepo.GetTrailByIdAsync(trailId);
        if (trail == null) return new TrailNotFoundError("findTrail","Trail not found");
        
        bool trailSuccessfullyDeleted = await sqlTrailRepo.DeleteTrail(trailId);
        if (!trailSuccessfullyDeleted)
        {
            return new TrailDeletionFailedError("deleteTrail", "Database failed to delete the trail.");
        }
        
        //happens only if trail was succesfully deleted
        var deletePicturesTask = blobTrailRepo.DeletePictures(trail.PicturesBlobNames, "fotos");
        var deleteGpxTask = blobTrailRepo.DeleteGpxFile(trail.GpxBlobName);
        bool[] results = await Task.WhenAll(deletePicturesTask, deleteGpxTask);


        if (!results[0] || !results[1])
        {
            return new BlobCleanupFailed("blobcleanup", "Deleting gpx or pictures failed."); 
        }

        return new TrailDeleted("deleteTrail", "deleting trail was succesful.");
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

    public async Task<OneOf<TrailResponseContract, TrailNotFoundError, NothingChangedError>> UpdateTrailInformation(UpdateTrailRequestContract request)
    {
        //trailresponsecontract mappen + andere errors doorgeven
       return (await sqlTrailRepo.UpdateTrail(request.AsModel())).MapT0(trail => trail.MapToResponseContract());
    }

    public async Task<CampingSpotResponseContract?> UpdateCampingSpotById(int campingSpotId, CampingSpotUpdateRequestContract request)
    {
        return (await sqlTrailRepo.UpdateCampingSpotByIdAsync(campingSpotId, request.AsModel()))?.AsContract();
    }
    

   
    public async Task<List<CampingSpotResponseContract>?> GetAllCampingspots()
    {
        return (await sqlTrailRepo.GetAllCampingspots())?.Select(x => x.AsContract()).ToList();
    }

    public async Task<OneOf<AddCampingspotSucces, TrailNotFoundError, CampingspotNotFoundError, DatabaseError>> AddCampingspotToTrail(int trailId, int campingspotId)
    {
        return await sqlTrailRepo.AddCampingspotToTrail(trailId, campingspotId);
    }

    public async Task<CampingSpot?> GetCampingSpotById(int campingSpotId)
    {
        return await sqlTrailRepo.GetCampingSpotByIdAsync(campingSpotId);
    }

    private async Task<OneOf<List<string>, BlobError>> WritePicturesToBlob(List<IFormFile>? pictures)
    {
        try
        {
            var ids = await blobTrailRepo.WriteMultipleBlobsAsync(pictures, "fotos");
            return ids;
        }
        catch (Exception ex)
        {
            return new BlobError("WritePictures", ex.Message);
        }
    }
    
    
}
