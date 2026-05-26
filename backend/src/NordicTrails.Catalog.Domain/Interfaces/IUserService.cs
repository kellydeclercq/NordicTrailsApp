using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Model;
using OneOf;

namespace NordicTrails.Catalog.Domain.Interfaces;

public interface IUserService
{
    
    Task<UserProfileResponseContract?> UpgradeToPremiumAsync(string userId);
    Task<UserProfileResponseContract?> GetUserByIdAsync(string userId);
    Task<UserProfileResponseContract?> CreateUserAsync(UserProfile userProfile);
    Task<bool> UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId);
    Task<List<TrailResponseContract>> GetCreatedTrailsFromUser(string userId);
    Task<List<CampingSpotResponseContract>> GetCreatedCampingspotsFromUser(string userId);
    Task<OneOf<TrailSaved, UserNotFoundError, TrailNotFoundError, DatabaseError>> SaveTrailAsUserAsync(string currentUserId, int requestTrailId);
    Task<List<TrailResponseContract>?> GetSavedTrailsAsync(string userId);
    Task<OneOf<TrailRemoved, UserNotFoundError, DatabaseError>> DeleteSavedTrailFromUserAsync(int trailId, string userId);
    Task<OneOf<TrailRemoved, UserNotFoundError, DatabaseError>> DeleteAllSavedTrailsAsync(int[] trailId, string userId);
}