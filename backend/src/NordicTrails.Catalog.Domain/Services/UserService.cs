using System.Data;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Services;

public class UserService(IUserRepository repo): IUserService
{
    public async Task<UserProfile?> UpgradeToPremiumAsync(string userId)
    {
        return await repo.UpgradeToPremiumAsync(userId);
    }

    public Task<UserProfile?> GetUserByIdAsync(string userId)
    {
       return repo.GetUserByIdAsync( userId);
       //TODO mappen naar contract
    }

    public Task<UserProfile?> CreateUserAsync(UserProfile userProfile)
    {
        return repo.CreateUserAsync(userProfile);
        //TODO mappen naar contract
    }
}