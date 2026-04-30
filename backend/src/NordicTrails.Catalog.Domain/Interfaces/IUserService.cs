using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Interfaces;

public interface IUserService
{
    Task<UserProfile?> GetUserById(string userId);
    Task UpgradeToPremiumAsync(string userId);
}