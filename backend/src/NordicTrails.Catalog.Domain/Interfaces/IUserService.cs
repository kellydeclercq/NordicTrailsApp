using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Interfaces;

public interface IUserService
{
    Task UpgradeToPremiumAsync(string userId);
    Task<UserProfile?> GetUserByIdAsync(string userId);
    Task<UserProfile?> CreateUserAsync(UserProfile userProfile);
}