using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Mapping;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Catalog.Persistence.Entities;
using NordicTrails.Catalog.Persistence.Mapping;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Persistence.Persistence;

public class SqlTrailRepository(TrailDbContext dbContext) : ISqlTrailRepository
{
    
    
    public async Task<Trail> CreateTrailAsync(Trail request) 
    {
        var trail = request.AsEntity();
        dbContext.Trails.Add(trail);
        await dbContext.SaveChangesAsync();
        return trail.AsModel(); //return geupdate obj.
    }

    public async Task<Trail?> GetTrailByIdAsync(int id)
    {
        var trail = await dbContext.Trails
            .Include(t => t.CampingSpots) 
            .Include(t => t.CreatedByUser) 
            .FirstOrDefaultAsync(t => t.TrailId == id);
        if (trail == null) return null;
        return trail.AsModel();
    }

    public async Task<CampingSpot> CreateCampingspotAsync(CampingSpot modelCampingSpot, int trailId)
    {
        var campingSpot = modelCampingSpot.AsEntity();
        var trail = await dbContext.Trails.FindAsync(trailId);
        if (trail != null) campingSpot.Trails.Add(trail);
        
        dbContext.CampingSpots.Add(campingSpot);
        await dbContext.SaveChangesAsync();
        return campingSpot.AsModel();
    }

    public async Task<Trail?> AddPicturesToTrail(int trailId, List<string> pictureIds)
    {
        try
        {
            var trail = await dbContext.Trails.FindAsync(trailId);
            if (trail == null) return null; //TODO notfound exception?
            trail.PicturesBlobNames.AddRange(pictureIds);
            await dbContext.SaveChangesAsync();
            return trail.AsModel(); //change tracking
        }
        catch (Exception e)
        {
            return null;
        }
    }

    public async Task<CampingSpot> AddPicturesToCampingspot(int cpId, List<string> pictureIds)
    {
        try
        {
            var campingSpot = await dbContext.CampingSpots.FindAsync(cpId);
            if (campingSpot == null) return null; //TODO notfound exception? and catch in controller somewhere?
            campingSpot.PhotoIds.AddRange(pictureIds);
            await dbContext.SaveChangesAsync();
            return campingSpot.AsModel(); //change tracking
        }
        catch (Exception e)
        {
            return null;
        }
    }
}