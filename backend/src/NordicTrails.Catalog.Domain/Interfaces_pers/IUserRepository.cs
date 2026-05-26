using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Model;
using OneOf;

namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface IUserRepository
{
    Task<UserProfile?> GetUserByIdAsync(string userId);
    Task<UserProfile?> CreateUserAsync(UserProfile userProfile);
    Task<UserProfile?> UpgradeToPremiumAsync(string userId);
    Task<bool> UpdateUserInfoAsync(UpdateProfileRequestContract requestContract, string userId);
    Task<List<Trail>> GetCreatedTrailsFromUser(string userId);
    Task<List<CampingSpot>> GetCreatedCampingspotsFromUser(string userId);
    Task<OneOf<TrailSaved, UserNotFoundError, TrailNotFoundError, DatabaseError>> SaveTrailAsUserAsync(int trailId, string userId);
    Task<List<Trail>?> GetSavedTrailsAsync(string userId);
    Task<OneOf<TrailRemoved, UserNotFoundError, DatabaseError>> DeleteSavedTrailFromUserAsync(int trailId, string userId);
    Task<OneOf<TrailRemoved, UserNotFoundError, DatabaseError>> DeleteAllSavedTrailFromUserAsync(int[] trailId, string userId);
}