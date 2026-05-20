using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Interfaces;

public interface IUserService
{
    //TODO alles nog mappen naar response contract!!!
    Task<UserProfileResponseContract?> UpgradeToPremiumAsync(string userId);
    Task<UserProfileResponseContract?> GetUserByIdAsync(string userId);
    Task<UserProfileResponseContract?> CreateUserAsync(UserProfile userProfile);
    Task UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId);
    Task<List<TrailResponseContract>?> GetCreatedTrailsFromUser(string userId);
    Task<List<CampingSpotResponseContract>?> GetCreatedCampingspotsFromUser(string userId);
    Task<bool> SaveTrailAsUserAsync(string currentUserId, int requestTrailId);
    Task<List<TrailResponseContract>?> GetSavedTrailsAsync(string userId);
    Task<bool> DeleteSavedTrailFromUserAsync(int trailId, string userId);
}