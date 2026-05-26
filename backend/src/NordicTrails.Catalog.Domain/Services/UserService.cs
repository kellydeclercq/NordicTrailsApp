using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Mapping;
using NordicTrails.Catalog.Domain.Model;
using OneOf;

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

    public async Task<bool> UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId)
    {
        return await repo.UpdateUserInfoAsync(requestContract, userId);
        //overbodig om hier te gaan mappen om naar databse te sturen aangezien het contract maar een paar simpele veldjes bevat om up te daten
    }

    public async Task<List<TrailResponseContract>> GetCreatedTrailsFromUser(string userId)
    {
       return (await repo.GetCreatedTrailsFromUser(userId)).Select(tr => tr.MapToResponseContract()).ToList();
      
    }

    public async Task<List<CampingSpotResponseContract>> GetCreatedCampingspotsFromUser(string userId)
    {
        var cp = await repo.GetCreatedCampingspotsFromUser(userId);
        return cp.Select(x => x.AsContract()).ToList();
    }

    public async Task<OneOf<TrailSaved, UserNotFoundError, TrailNotFoundError, DatabaseError>> SaveTrailAsUserAsync(string currentUserId, int requestTrailId)
    {
        
        return await repo.SaveTrailAsUserAsync(requestTrailId, currentUserId);
       
    }

    public async Task<List<TrailResponseContract>?> GetSavedTrailsAsync(string userId)
    {
        return (await repo.GetSavedTrailsAsync(userId))?.Select(tr => tr.MapToResponseContract()).ToList();
    }

    public async Task<OneOf<TrailRemoved, UserNotFoundError, DatabaseError>> DeleteSavedTrailFromUserAsync(int trailId, string userId)
    {
        return await repo.DeleteSavedTrailFromUserAsync(trailId, userId);
    }

    public async Task<OneOf<TrailRemoved, UserNotFoundError, DatabaseError>> DeleteAllSavedTrailsAsync(int[] trailId, string userId)
    {
       return await repo.DeleteAllSavedTrailFromUserAsync(trailId, userId);
    }
}