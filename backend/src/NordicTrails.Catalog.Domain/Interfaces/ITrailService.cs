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
    Task<CampingSpotResponseContract?> CreateCampingSpot(int trailId, CampingSpotRequestContract request);
    Task<OneOf<TrailDeleted, TrailDeletionFailedError, BlobCleanupFailed, TrailNotFoundError>> DeleteTrail(int trailId);
    Task<bool> DeleteCampingSpot(int campingspotId);
    Task<List<TrailResponseContract>?> GetAllTrailsPaginated(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance, string? level);
    Task<OneOf<TrailResponseContract, TrailNotFoundError, NothingChangedError>> UpdateTrailInformation(UpdateTrailRequestContract request);
    Task<CampingSpotResponseContract?> UpdateCampingSpotById(int campingSpotId, CampingSpotUpdateRequestContract request);
    Task<List<CampingSpotResponseContract>?> GetAllCampingspots();
    Task<OneOf<AddCampingspotSucces, TrailNotFoundError, CampingspotNotFoundError, DatabaseError>> AddCampingspotToTrail(int trailId, int campingspotId);

    Task<CampingSpot?> GetCampingSpotById(int campingSpotId);
}
