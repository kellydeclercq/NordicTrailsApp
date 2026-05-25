using Microsoft.EntityFrameworkCore;
using OneOf;
using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Catalog.Persistence.Mapping;

namespace NordicTrails.Catalog.Persistence.Persistence;

public class UserRepository(TrailDbContext dbContext): IUserRepository
{
    public async Task<UserProfile?> GetUserByIdAsync(string userId)
    {
        var user = await dbContext.UserProfiles.Where(x => x.Id == userId).FirstOrDefaultAsync();
        return user?.AsModel();
    }

    public async Task<UserProfile?> CreateUserAsync(UserProfile userProfile)
    {
        var entity = userProfile.AsEntity();
        var user = await dbContext.UserProfiles.AddAsync(entity);
        await dbContext.SaveChangesAsync();
        return user.Entity.AsModel();
    }

    public async Task<UserProfile?> UpgradeToPremiumAsync(string userId)
    {
        var user = await dbContext.UserProfiles.Where(x => x.Id == userId).FirstOrDefaultAsync();
        if (user == null) return null;

        user.IsPayingMember = true;
        await dbContext.SaveChangesAsync();
        
        return user.AsModel();
    }

    public async Task<bool> UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId)
    {
        var user =  await dbContext.UserProfiles.Where(x => x.Id == userId).FirstOrDefaultAsync();
        if (user == null) return false;
        
        if (requestContract.DisplayName != null) 
        {
            user.DisplayName = requestContract.DisplayName;
        }
    
        if (requestContract.PhoneNumber != null) 
        {
            user.PhoneNumber = requestContract.PhoneNumber;
        }
        
        await dbContext.SaveChangesAsync();
        return true;
        
    }

    public async Task<List<Trail>> GetCreatedTrailsFromUser(string userId)
    {
        var result =  dbContext.Trails.Where(x => x.CreatedByUserId == userId);
        var trails = await result.ToListAsync();
        return trails.Select(x => x.AsModel()).ToList();
    }

    public async Task<List<CampingSpot>> GetCreatedCampingspotsFromUser(string userId)
    {
        var query = dbContext.CampingSpots.Where(x => x.CreatedByUserId == userId);
        var cp = await query.ToListAsync();
        return cp.Select(x => x.AsModel()).ToList();
    }
    

    public async Task<OneOf<TrailSaved, UserNotFoundError, TrailNotFoundError, DatabaseError>> SaveTrailAsUserAsync(int trailId, string userId)
    {
        var user = await dbContext.UserProfiles
            .Include(t => t.SavedTrails)
            .FirstOrDefaultAsync(t => t.Id == userId);
        if (user == null) return new UserNotFoundError("findUser", "User not found.");
        
        var trail = await dbContext.Trails.FindAsync(trailId);
        if (trail == null) return new TrailNotFoundError("findTrail", "Trail not found.");

        if (user.SavedTrails.Any(t => t.TrailId == trailId))
            return new TrailSaved("alreadySaved", "Trail was already saved.");
        
        user.SavedTrails.Add(trail);
        
        try
        {
            await dbContext.SaveChangesAsync();
            return new TrailSaved("saveTrail", "Trail saved successfully.");
        }
        catch (DbUpdateException ex)
        {
            return new DatabaseError("saveTrail", ex.Message);
        }
    }

    public async Task<List<Trail>?> GetSavedTrailsAsync(string userId)
    {
        var user = await dbContext.UserProfiles
            .Include(t => t.SavedTrails)
            .FirstOrDefaultAsync(t => t.Id == userId);

        return user?.SavedTrails.Select(t => t.AsModel()).ToList();
    }

    public async Task<OneOf<TrailRemoved, UserNotFoundError, DatabaseError>> DeleteSavedTrailFromUserAsync(int trailId, string userId)
    {
        var user = await dbContext.UserProfiles
            .Include(t => t.SavedTrails)
            .FirstOrDefaultAsync(t => t.Id == userId);
        
        if (user == null) return new UserNotFoundError("findUser", "User not found.");
        
        user.SavedTrails.RemoveAll(t => t.TrailId == trailId);
        
        try
        {
            var result = await dbContext.SaveChangesAsync();
            return new TrailRemoved("deleteTrail", "Trail removed from saved list.");
        }
        catch (DbUpdateException ex)
        {
            return new DatabaseError("deleteSavedTrail", ex.Message);
        }
    }
}