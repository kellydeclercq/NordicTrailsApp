using Microsoft.AspNetCore.Http;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Model;
namespace NordicTrails.Catalog.Domain.Interfaces;

public interface ITrailService
{
    Task<TrailResponseContract?> CreateTrailAsync(TrailRequestContract request, string? currentUserId);
    Task<TrailResponseContract?> GetTrailByIdAsync(int id);
    Task<CampingSpotResponseContract?> CreateCampingSpot(int trailId, CampingSpotRequestContract request);
    Task<byte[]> GetBlobPictureAsync(string fileName);
    Task<TrailResponseContract?> AddPicturesToTrail(int trailId, List<IFormFile> pictures);
    Task<CampingSpotResponseContract?> AddPicturesToCampingSpot(int trailId, List<IFormFile> pictures);
    Task<bool> DeleteTrail(int trailId);
    Task<bool> DeleteCampingSpot(int campingspotId);
    Task<List<TrailResponseContract>?> GetAllTrailsPaginated(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance, string? level);
    Task<TrailResponseContract?> UpdateTrailInformation(UpdateTrailRequestContract request);
    Task<CampingSpotResponseContract?> UpdateCampingSpotById(int campingSpotId, CampingSpotUpdateRequestContract request);
    Task<bool> SaveTrailAsUserAsync(string userId, int trailId);
    Task<List<Trail>?> GetSavedTrailsAsync(string userId);
    Task<bool> DeleteSavedTrailFromUserAsync(int trailId, string userId);
    Task<List<CampingSpotResponseContract>?> GetAllCampingspots();
    Task<bool?> AddCampingspotToTrail(int trailId, int campingspotId);

    Task<CampingSpot?> GetCampingSpotById(int campingSpotId);
}
