using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface ISqlTrailRepository
{
    Task<Trail> CreateTrailAsync(Trail trailModel); //TODO checken is dit oke?
    Task<Trail?> GetTrailByIdAsync(int id);
    Task<CampingSpot> CreateCampingspotAsync(CampingSpot modelCampingSpot, int trailId);
    Task<Trail?>  AddPicturesToTrail(int trailId, List<string> pictureIds);
    Task<CampingSpot> AddPicturesToCampingspot(int trailId, List<string> pictureIds);
    Task<bool> DeleteTrail(int trailId);
    Task<CampingSpot?> GetCampingSpotByIdAsync(int campingspotId);
    Task<bool> DeleteCampingspot(int campingspotId);
    Task<List<Trail>?> GetAllTrailsPaginatedAsync(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance, string? level);
    Task<Trail?> UpdateTrail(TrailUpdateModel request);
    Task<CampingSpot?> UpdateCampingSpotByIdAsync(int campingSpotId, CampingSpotUpdateModel model);
    Task<bool> SaveTrailAsUserAsync(int trailId, string userId);
    Task<List<Trail>?> GetSavedTrailsAsync(string userId);
    Task<bool> DeleteSavedTrailFromUserAsync(int trailId, string userId);
    Task<List<CampingSpot>?> GetAllCampingspots();
    Task<bool?> AddCampingspotToTrail(int trailId, int campingspotId);
}