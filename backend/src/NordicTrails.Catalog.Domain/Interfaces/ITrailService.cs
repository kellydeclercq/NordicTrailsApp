using Microsoft.AspNetCore.Http;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Model;
using OneOf;
namespace NordicTrails.Catalog.Domain.Interfaces;

public interface ITrailService
{
    Task<OneOf<TrailResponseContract, BlobError, DatabaseError>> CreateTrailAsync(TrailRequestContract request, string? currentUserId);
    Task<TrailResponseContract?> GetTrailByIdAsync(int id);
    Task<OneOf<CampingSpotResponseContract, TrailNotFoundError, DatabaseError, BlobError>> CreateCampingSpot(int trailId, CampingSpotRequestContract request);
    Task<OneOf<Deleted, DeletionFailedError, BlobCleanupFailed, TrailNotFoundError>> DeleteTrail(int trailId);
    Task<OneOf<CampingspotNotFoundError, Deleted, DatabaseError>> DeleteCampingSpot(int campingspotId);
    Task<List<TrailResponseContract>?> GetAllTrailsPaginated(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance, string? level);
    Task<OneOf<TrailResponseContract, TrailNotFoundError, NothingChangedError>> UpdateTrailInformation(UpdateTrailRequestContract request);
    Task<OneOf<CampingSpotResponseContract, CampingspotNotFoundError, NothingChangedError, DatabaseError>> UpdateCampingSpotById(int campingSpotId, CampingSpotUpdateRequestContract request);
    Task<OneOf<List<CampingSpotResponseContract>, CampingspotNotFoundError, DatabaseError>>  GetAllCampingspots();
    Task<OneOf<AddCampingspotSucces, TrailNotFoundError, CampingspotNotFoundError, DatabaseError>> AddCampingspotToTrail(int trailId, int campingspotId);

    Task<CampingSpot?> GetCampingSpotById(int campingSpotId);
}
