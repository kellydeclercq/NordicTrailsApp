using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Model;
using OneOf;

namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface ISqlTrailRepository
{
    Task<OneOf<Trail, DatabaseError>> CreateTrailAsync(Trail trailModel);
    Task<Trail?> GetTrailByIdAsync(int id);
    Task<CampingSpot> CreateCampingspotAsync(CampingSpot modelCampingSpot, int trailId);
    Task<bool> DeleteTrail(int trailId);
    Task<CampingSpot?> GetCampingSpotByIdAsync(int campingspotId);
    Task<bool> DeleteCampingspot(int campingspotId);
    Task<List<Trail>?> GetAllTrailsPaginatedAsync(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance, string? level);
    Task<OneOf<Trail, TrailNotFoundError, NothingChangedError>> UpdateTrail(TrailUpdateModel request);
    Task<CampingSpot?> UpdateCampingSpotByIdAsync(int campingSpotId, CampingSpotUpdateModel model);
    Task<List<CampingSpot>?> GetAllCampingspots();
    Task<OneOf<AddCampingspotSucces, TrailNotFoundError, CampingspotNotFoundError, DatabaseError>> AddCampingspotToTrail(int trailId, int campingspotId);
}