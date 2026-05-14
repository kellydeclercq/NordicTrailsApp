namespace NordicTrails.Catalog.Domain.Model;

public class UserProfile
{ 
    public required string UserId { get; set; } 
    public string? DisplayName { get; set; } 
    public required bool IsPayingMember { get; set; }
    public bool IsAdmin { get; set; }
    public ICollection<Trail> CreatedTrails { get; set; } = new List<Trail>();
    public ICollection<CampingSpot> CreatedCampingSpots { get; set; } = new List<CampingSpot>();
    public List<Trail> SavedTrails { get; set; } = [];
    public string? PhoneNumber { get; set; }
}
