using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Mapping;

public static class UserMapping
{
    public static UserProfileResponseContract AsResponseContract(this UserProfile request)
    {
        return new UserProfileResponseContract()
        {
            UserId = request.UserId,
            DisplayName = request.DisplayName,
            IsPayingMember =  request.IsPayingMember,
            IsAdmin =  request.IsAdmin,
            CreatedTrails = request.CreatedTrails.Select(tr => tr.MapToResponseContract()).ToList(),
            CreatedCampingSpots = request.CreatedCampingSpots.Select(cp => cp.AsContract()).ToList(),
            SavedTrails = request.SavedTrails.Select(tr=> tr.MapToResponseContract()).ToList(),
            PhoneNumber =  request.PhoneNumber
        };
    }
    
}