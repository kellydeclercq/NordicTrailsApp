using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Mapping;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Catalog.Persistence.Entities;
using NordicTrails.Catalog.Persistence.Mapping;
using NordicTrails.Shared.Enum;
using OneOf;

namespace NordicTrails.Catalog.Persistence.Persistence;

public class SqlTrailRepository(TrailDbContext dbContext) : ISqlTrailRepository
{
    
    
    public async Task<OneOf<Trail, DatabaseError>> CreateTrailAsync(Trail request) 
    {
        try
        {
            var trail = request.AsEntity();
            dbContext.Trails.Add(trail);
            await dbContext.SaveChangesAsync();
            return trail.AsModel(); 
        }
        catch (DbUpdateException ex)
        {
            return new DatabaseError("CreateTrail", ex.Message);
        }
       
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
        return campingspot?.AsModel();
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

    public async Task<OneOf<Trail, TrailNotFoundError, NothingChangedError>> UpdateTrail(TrailUpdateModel request) 
    { 
        var trailEntity = await GetTrailEntityByID(request.TrailId);
        if (trailEntity == null) return new TrailNotFoundError("findTrail", "Trail not found");
        
        trailEntity.Title = request.Title;
        trailEntity.ShortDescription = request.ShortDescription;
        
        var rows =  await dbContext.SaveChangesAsync();
        if (rows > 0) return trailEntity.AsModel();
        return new NothingChangedError("updateTrail", "updating trail failed");
    }

    public async Task<CampingSpot?> UpdateCampingSpotByIdAsync(int campingSpotId, CampingSpotUpdateModel model)
    {
        var campingSpot = await dbContext.CampingSpots.FindAsync(campingSpotId);
        if (campingSpot == null) return null;
        
        campingSpot.Name = model.Name;
        campingSpot.Description = model.Description;
        var rows =  await dbContext.SaveChangesAsync();
        if (rows > 0) return campingSpot.AsModel();
        return null;
        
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

    public async Task<OneOf<AddCampingspotSucces, TrailNotFoundError, CampingspotNotFoundError, DatabaseError>> AddCampingspotToTrail(int trailId, int campingspotId)
    {
        try
        {
            var cp = await dbContext.CampingSpots.FindAsync(campingspotId);
            if (cp is null) return new CampingspotNotFoundError("findCampingspot", "Campingspot not found");
            
            var trail = await dbContext.Trails
                .Include(t => t.CampingSpots)
                .FirstOrDefaultAsync(t => t.TrailId == trailId);
            if  (trail is null) return new TrailNotFoundError("findTrail", "Trail not found");
            
            bool isAlreadyLinked = trail.CampingSpots.Any(c => c.CampingSpotId == campingspotId);
            if (isAlreadyLinked)
            {
                return new DatabaseError("alreadyLinked", "This camping spot is already linked to the trail.");
            }
            
            trail.CampingSpots.Add(cp);
            var result = await dbContext.SaveChangesAsync();
            
            if (result > 0) return new AddCampingspotSucces("addCampingspot", "Adding camping spot to trail was successful.");
            return new DatabaseError("databaseError", "No changes were saved to the database.");
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
            return new DatabaseError("databaseError", "Something went wrong with the server.");
        }
    }


    private async Task<TrailEntity?> GetTrailEntityByID(int id)
    {
        return await dbContext.Trails
            .Include(t => t.CampingSpots) 
            .Include(t => t.CreatedByUser) 
            .FirstOrDefaultAsync(t => t.TrailId == id);
    }
}