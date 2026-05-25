using Microsoft.AspNetCore.Http;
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
        trailModel.StartingPointLocation = location;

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

   

    public async Task<OneOf<CampingSpotResponseContract, TrailNotFoundError, DatabaseError, BlobError>> CreateCampingSpot(int trailId, CampingSpotRequestContract request)
    {
        var trail = await sqlTrailRepo.GetTrailByIdAsync(trailId);
        if (trail == null) return new TrailNotFoundError("findTrail", "Trail not found");
    
        var modelCampingSpot = request.AsModel();
    
        if (request.Pictures is not null)
        {
            var picturesDict = await WritePicturesToBlob(request.Pictures);

            // succes (T0)?
            if (picturesDict.TryPickT0(out var pictures, out _))
            {
                modelCampingSpot.PhotoIds = pictures; 
            }
            else
            {
                //error (T1) + returnen want we willen per se fotos hebben hier!
                return new BlobError("blobError", "Uploading pictures failed.");
            }
        }

        var result = await sqlTrailRepo.CreateCampingspotAsync(modelCampingSpot, trailId);

        // Rollback 
        if (result.IsT1 || result.IsT2) 
        {
            await blobTrailRepo.DeletePictures(modelCampingSpot.PhotoIds, "fotos");
        }
    
        return result.Match<OneOf<CampingSpotResponseContract, TrailNotFoundError, DatabaseError, BlobError>>(
            campingSpot => campingSpot.AsContract(), 
            trailNotFound => trailNotFound,          
            dbError => dbError                       
        );
    }
    
    

    public async Task<OneOf<Deleted, DeletionFailedError, BlobCleanupFailed, TrailNotFoundError>> DeleteTrail(int trailId)
    {
        var trail = await sqlTrailRepo.GetTrailByIdAsync(trailId);
        if (trail == null) return new TrailNotFoundError("findTrail","Trail not found");
        
        bool trailSuccessfullyDeleted = await sqlTrailRepo.DeleteTrail(trailId);
        if (!trailSuccessfullyDeleted)
        {
            return new DeletionFailedError("deleteTrail", "Database failed to delete the trail.");
        }
        
        //happens only if trail was succesfully deleted
        var deletePicturesTask = blobTrailRepo.DeletePictures(trail.PicturesBlobNames, "fotos");
        var deleteGpxTask = blobTrailRepo.DeleteGpxFile(trail.GpxBlobName);
        bool[] results = await Task.WhenAll(deletePicturesTask, deleteGpxTask);


        if (!results[0] || !results[1])
        {
            return new BlobCleanupFailed("blobcleanup", "Deleting gpx or pictures failed."); 
        }

        return new Deleted("deleteTrail", "deleting trail was succesful.");
    }

    public async Task<OneOf<CampingspotNotFoundError, Deleted, DatabaseError>> DeleteCampingSpot(int campingspotId)
    {
        var result = await sqlTrailRepo.DeleteCampingspot(campingspotId);
       
        //proberen cp eruit te halen
        if (result.TryPickT1(out var deletedCp, out var error))
        {
            //als dat lukt foto's verwijderen
            if (deletedCp.PhotoIds.Count != 0)
            {
                var deletePicturesSuccessful = await blobTrailRepo.DeletePictures(deletedCp.PhotoIds, "fotos");
                if (!deletePicturesSuccessful) Console.WriteLine("Could not delete the campingspot pictures from blob.");
            }

            return new Deleted("deleteCampingspot", "campingspot deleted");
        }

        //als we hier komen is er iets fout gegaan !
        return error.Match<OneOf<CampingspotNotFoundError, Deleted, DatabaseError>>(
            notFound => notFound,
            dbError => dbError
        );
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

    public async Task<OneOf<CampingSpotResponseContract, CampingspotNotFoundError, NothingChangedError, DatabaseError>> UpdateCampingSpotById(int campingSpotId, CampingSpotUpdateRequestContract request)
    {
        var result = await sqlTrailRepo.UpdateCampingSpotByIdAsync(campingSpotId, request.AsModel());
        return result.Match<OneOf<CampingSpotResponseContract, CampingspotNotFoundError, NothingChangedError, DatabaseError>>(
            cp => cp.AsContract(),
            notfound => notfound,
            nothing => nothing,
            dberror => dberror
        );
    }
    

   
    public async Task<OneOf<List<CampingSpotResponseContract>, CampingspotNotFoundError, DatabaseError>> GetAllCampingspots()
    {
        var result = await sqlTrailRepo.GetAllCampingspots();
        return result.Match<OneOf<List<CampingSpotResponseContract>, CampingspotNotFoundError, DatabaseError>>(
            cp => cp.Select(cps => cps.AsContract()).ToList(),
            notfound => notfound,
            dbError => dbError
        );
    }

    public async Task<OneOf<AddCampingspotSucces, TrailNotFoundError, CampingspotNotFoundError, DatabaseError>> AddCampingspotToTrail(int trailId, int campingspotId)
    {
        return await sqlTrailRepo.AddCampingspotToTrail(trailId, campingspotId);
    }

    public async Task<CampingSpot?> GetCampingSpotById(int campingSpotId)
    {
        return await sqlTrailRepo.GetCampingSpotByIdAsync(campingSpotId);
    }

    private async Task<OneOf<List<string>, BlobError>> WritePicturesToBlob(List<IFormFile> pictures)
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
