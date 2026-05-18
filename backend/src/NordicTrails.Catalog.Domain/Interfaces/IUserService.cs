using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Interfaces;

public interface IUserService
{
    Task<UserProfile?> UpgradeToPremiumAsync(string userId);
    Task<UserProfile?> GetUserByIdAsync(string userId);
    Task<UserProfile?> CreateUserAsync(UserProfile userProfile);
    Task UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId);
    Task<List<Trail>?> GetCreatedTrailsFromUser(string userId);
    Task<List<CampingSpotResponseContract>?> GetCreatedCampingspotsFromUser(string userId);
}