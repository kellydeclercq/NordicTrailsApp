using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Model;
using OneOf;

namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface ISqlTrailRepository
{
    Task<OneOf<Trail, DatabaseError>> CreateTrailAsync(Trail trailModel);
    Task<Trail?> GetTrailByIdAsync(int id);
    Task<OneOf<CampingSpot, TrailNotFoundError, DatabaseError>> CreateCampingspotAsync(CampingSpot modelCampingSpot, int trailId);
    Task<bool> DeleteTrail(int trailId);
    Task<CampingSpot?> GetCampingSpotByIdAsync(int campingspotId);
    Task<OneOf<CampingspotNotFoundError, CampingSpot, DatabaseError>> DeleteCampingspot(int campingspotId);
    Task<List<Trail>?> GetAllTrailsPaginatedAsync(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance, string? level);
    Task<OneOf<Trail, TrailNotFoundError, NothingChangedError>> UpdateTrail(TrailUpdateModel request);
    Task<OneOf<CampingSpot, CampingspotNotFoundError, NothingChangedError, DatabaseError>> UpdateCampingSpotByIdAsync(int campingSpotId, CampingSpotUpdateModel model);
    Task<OneOf<List<CampingSpot>, CampingspotNotFoundError, DatabaseError>> GetAllCampingspots();
    Task<OneOf<AddCampingspotSucces, TrailNotFoundError, CampingspotNotFoundError, DatabaseError>> AddCampingspotToTrail(int trailId, int campingspotId);
}