using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Contracts;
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
        var trail = await GetTrailEntityByID(id);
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

    public async Task<bool> DeleteTrail(int trailId)
    {
        try
        {
            var trail = await dbContext.Trails.FindAsync(trailId);
            if (trail != null)
            {
                dbContext.Trails.Remove(trail); //EF deletes data in join table
                // we let the campingspots itself exist since it could be reused in other trails
                await dbContext.SaveChangesAsync(); 
                return true;
            }
            return false;
        }
        catch (Exception e)
        {
            return false;
        }
    }

    public async Task<CampingSpot?> GetCampingSpotByIdAsync(int campingspotId)
    {
        var campingspot = await dbContext.CampingSpots.FindAsync(campingspotId);
        if (campingspot == null) return null;
        return campingspot.AsModel();
    }

    public async Task<bool> DeleteCampingspot(int campingspotId)
    {
        var campingspot = await dbContext.CampingSpots.FindAsync(campingspotId);
        if (campingspot == null) return false;
        dbContext.CampingSpots.Remove(campingspot);
        await dbContext.SaveChangesAsync();
        return true;
        
    }
    


    public async Task<List<Trail>?> GetAllTrailsPaginatedAsync(int page, int pageSize, string? searchQuery, double? minDistance, double? maxDistance,
        string? level)
    {
        var skipAmount = (page - 1) * pageSize;
        //start query
        var query = dbContext.Trails.AsQueryable();
        
        //Filter
        if (!string.IsNullOrWhiteSpace(searchQuery))
        {
            var searchTerm = searchQuery.ToLower();
            query = query.Where(t => t.Title.ToLower().Contains(searchTerm));
        }
        if (minDistance.HasValue)
            query = query.Where(t => t.DistanceInKm >= minDistance.Value);

        if (maxDistance.HasValue)
            query = query.Where(t => t.DistanceInKm <= maxDistance.Value);

        if (!string.IsNullOrWhiteSpace(level))
        {
            if (Enum.TryParse<DifficultyLevel>(level, true, out var levelEnum))
            {
                query = query.Where(t => t.Difficulty == levelEnum);
            }
            else
            {
                //TODO skip for now, exception?
            }
        }
            
        
        //paginering
        var trails = await query
            .Skip(skipAmount)
            .Take(pageSize)
            .ToListAsync(); 
        
        return trails.Select(trail => trail.AsModel()).ToList();

    }

    public async Task<Trail?> UpdateTrail(TrailUpdateModel request) 
    { 
        var trailEntity = await GetTrailEntityByID(request.TrailId);
        if (trailEntity == null) return null;
        
        trailEntity.Title = request.Title;
        trailEntity.ShortDescription = request.ShortDescription;
        
        var rows =  await dbContext.SaveChangesAsync();
        if (rows > 0) return trailEntity.AsModel();
        return null;
    }

    public async Task<CampingSpot?> UpdateCampingSpotByIdAsync(int campingSpotId, CampingSpotUpdateModel model)
    {
        var campingSpot = await dbContext.CampingSpots.FindAsync(campingSpotId);
        if (campingSpot == null) return null;
        
        campingSpot.Name = model.Name;
        campingSpot.Description = model.Description;
        campingSpot.AddressHouseNumber = model.AddressHouseNumber;
        campingSpot.AddressStreet = model.AddressStreet;
        campingSpot.AddressPostalCode = model.AddressPostalCode;
        campingSpot.TelephoneNumberCamping = model.TelephoneNumberCamping;
        campingSpot.Latitude = model.Latitude;
        campingSpot.Longitude = model.Longitude;
        campingSpot.CampingType =  model.CampingType;
        
        var rows =  await dbContext.SaveChangesAsync();
        if (rows > 0) return campingSpot.AsModel();
        return null;
        
    }

    public async Task<bool> SaveTrailAsUserAsync(int trailId, string userId)
    {
        var user = await dbContext.UserProfiles
            .Include(t => t.SavedTrails)
            .FirstOrDefaultAsync(t => t.Id == userId);
           
        var trail = await dbContext.Trails.FindAsync(trailId);
        
        if (user is null) throw new Exception("User not found"); //TODO exception beter afhandelen
        if (trail is null) throw new Exception("Trail not found");
        
        if (!user.SavedTrails.Any(t => t.TrailId == trailId))
        {
            user.SavedTrails.Add(trail);
            var result = await dbContext.SaveChangesAsync();
            return result > 0; 
        }
        return true;
    }

    public async Task<List<Trail>?> GetSavedTrailsAsync(string userId)
    {
        var user = await dbContext.UserProfiles
            .Include(t => t.SavedTrails)
            .FirstOrDefaultAsync(t => t.Id == userId);

        return user?.SavedTrails.Select(t => t.AsModel()).ToList();

    }

    public async Task<bool> DeleteSavedTrailFromUserAsync(int trailId, string userId)
    {
        var user = await dbContext.UserProfiles
            .Include(t => t.SavedTrails)
            .FirstOrDefaultAsync(t => t.Id == userId);
        if (user == null) throw new Exception();
        user.SavedTrails.RemoveAll(t => t.TrailId == trailId);
        var result = await dbContext.SaveChangesAsync();
        return result > 0;
    }

    public async Task<List<CampingSpot>?> GetAllCampingspots()
    {
        try
        {
            var list = await dbContext.CampingSpots.ToListAsync();
            return list.Select(x => x.AsModel()).ToList();
        }
        catch (Exception e)
        {
           return null;
        }
    }

    public async Task<bool?> AddCampingspotToTrail(int trailId, int campingspotId)
    {
        try
        {
            var cp = dbContext.CampingSpots.Find(campingspotId);
            if (cp is null) return false;
            var trail = await dbContext.Trails.FindAsync(trailId);
            if  (trail is null) return false;
            trail.CampingSpots.Add(cp);
            var result = await dbContext.SaveChangesAsync();
            if (result > 0) return true;
        }
        catch (Exception e)
        {
            return null;
        }

        return false;
    }


    private async Task<TrailEntity?> GetTrailEntityByID(int id)
    {
        return await dbContext.Trails
            .Include(t => t.CampingSpots) 
            .Include(t => t.CreatedByUser) 
            .FirstOrDefaultAsync(t => t.TrailId == id);
    }
}