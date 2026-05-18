using System.Data;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Mapping;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Services;

public class UserService(IUserRepository repo): IUserService
{
    public async Task<UserProfile?> UpgradeToPremiumAsync(string userId)
    {
        return await repo.UpgradeToPremiumAsync(userId);
    }

    public async Task<UserProfile?> GetUserByIdAsync(string userId)
    {
       return await repo.GetUserByIdAsync( userId);
       //TODO mappen naar contract
    }

    public async Task<UserProfile?> CreateUserAsync(UserProfile userProfile)
    {
        return await repo.CreateUserAsync(userProfile);
        //TODO mappen naar contract
    }

    public async Task UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId)
    {
        await repo.UpdateUserInfoAsync(requestContract, userId);
        //TODO mappen naar modelobject? beetje overbodig 
    }

    public async Task<List<Trail>?> GetCreatedTrailsFromUser(string userId)
    {
       return await repo.GetCreatedTrailsFromUser(userId);
       //TODO map naar contract
    }

    public async Task<List<CampingSpotResponseContract>?> GetCreatedCampingspotsFromUser(string userId)
    {
        var cp = await repo.GetCreatedCampingspotsFromUser(userId);
        return cp?.Select(x => x.AsContract()).ToList();
    }
}