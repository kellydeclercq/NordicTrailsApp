using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Catalog.Persistence.Mapping;

namespace NordicTrails.Catalog.Persistence.Persistence;

public class UserRepository(TrailDbContext dbContext): IUserRepository
{
    public async Task<UserProfile?> GetUserByIdAsync(string userId)
    {
        var user = await dbContext.UserProfiles.Where(x => x.Id == userId).FirstOrDefaultAsync();
        return user.AsModel();
    }

    public async Task<UserProfile?> CreateUserAsync(UserProfile userProfile)
    {
        var entity = userProfile.AsEntity();
        var user = await dbContext.UserProfiles.AddAsync(entity);
        dbContext.SaveChanges();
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

    public async Task<List<Trail>?> GetCreatedTrailsFromUser(string userId)
    {
        var result =  dbContext.Trails.Where(x => x.CreatedByUserId == userId);
        var trails = await result.ToListAsync();
        return trails.Select(x => x.AsModel()).ToList();
    }

    public async Task<List<CampingSpot>?> GetCreatedCampingspotsFromUser(string userId)
    {
        var query = dbContext.CampingSpots.Where(x => x.CreatedByUserId == userId);
        var cp = await query.ToListAsync();
        return cp.Select(x => x.AsModel()).ToList();
    }
}