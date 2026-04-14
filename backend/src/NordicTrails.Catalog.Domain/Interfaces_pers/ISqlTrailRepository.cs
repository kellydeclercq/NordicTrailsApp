using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface ISqlTrailRepository
{
    Task<Trail> CreateTrailAsync(Trail trailModel); //TODO checken is dit oke?
    Task<Trail?> GetTrailByIdAsync(int id);
    Task<CampingSpot> CreateCampingspotAsync(CampingSpot modelCampingSpot, int trailId);
    Task<Trail?>  AddPicturesToTrail(int trailId, List<string> pictureIds);
    Task<CampingSpot> AddPicturesToCampingspot(int trailId, List<string> pictureIds);
}