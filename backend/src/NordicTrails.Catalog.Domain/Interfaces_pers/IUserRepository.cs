using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface IUserRepository
{
    Task<UserProfile?> GetUserByIdAsync(string userId);
    Task<UserProfile?> CreateUserAsync(UserProfile userProfile);
    Task<UserProfile?> UpgradeToPremiumAsync(string userId);
    Task<bool> UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId);
    Task<List<Trail>?> GetCreatedTrailsFromUser(string userId);
    Task<List<CampingSpot>?> GetCreatedCampingspotsFromUser(string userId);
    Task<bool> SaveTrailAsUserAsync(int trailId, string userId);
    Task<List<Trail>?> GetSavedTrailsAsync(string userId);
    Task<bool> DeleteSavedTrailFromUserAsync(int trailId, string userId);
}