using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;

namespace NordicTrails.Catalog.Contracts.user;

public class UserProfileResponseContract
{
    public required string UserId { get; set; } 
    public string? DisplayName { get; set; } 
    public required bool IsPayingMember { get; set; }
    public bool IsAdmin { get; set; }
    public ICollection<TrailResponseContract>? CreatedTrails { get; set; }
    public ICollection<CampingSpotResponseContract>? CreatedCampingSpots { get; set; }
    public List<TrailResponseContract> SavedTrails { get; set; } = [];
    public string? PhoneNumber { get; set; }
}

