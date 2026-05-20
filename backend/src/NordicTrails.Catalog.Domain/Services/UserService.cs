using System.Data;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Mapping;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Services;

public class UserService(IUserRepository repo): IUserService
{
    public async Task<UserProfileResponseContract?> UpgradeToPremiumAsync(string userId)
    {
        return (await repo.UpgradeToPremiumAsync(userId))?.AsResponseContract();
    }

    public async Task<UserProfileResponseContract?> GetUserByIdAsync(string userId)
    {
       return (await repo.GetUserByIdAsync( userId))?.AsResponseContract();

    }

    public async Task<UserProfileResponseContract?> CreateUserAsync(UserProfile userProfile)
    {
        return (await repo.CreateUserAsync(userProfile))?.AsResponseContract();
    
    }

    public async Task UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId)
    {
        await repo.UpdateUserInfoAsync(requestContract, userId);
        //overbodig om hier te gaan mappen om naar databse te sturen aangezien het contract maar een paar simpele veldjes bevat om up te daten
    }

    public async Task<List<TrailResponseContract>?> GetCreatedTrailsFromUser(string userId)
    {
       return (await repo.GetCreatedTrailsFromUser(userId))?.Select(tr => tr.MapToResponseContract()).ToList();
      
    }

    public async Task<List<CampingSpotResponseContract>?> GetCreatedCampingspotsFromUser(string userId)
    {
        var cp = await repo.GetCreatedCampingspotsFromUser(userId);
        return cp?.Select(x => x.AsContract()).ToList();
    }

    public async Task<bool> SaveTrailAsUserAsync(string currentUserId, int requestTrailId)
    {
        try
        {
            return await repo.SaveTrailAsUserAsync(requestTrailId, currentUserId);
        }
        catch  //TODO gericht exceptie opvangen?
        {
            return false;
        }
    }

    public async Task<List<TrailResponseContract>?> GetSavedTrailsAsync(string userId)
    {
        return (await repo.GetSavedTrailsAsync(userId))?.Select(tr => tr.MapToResponseContract()).ToList();
    }

    public async Task<bool> DeleteSavedTrailFromUserAsync(int trailId, string userId)
    {
        return await repo.DeleteSavedTrailFromUserAsync(trailId, userId);
    }
}