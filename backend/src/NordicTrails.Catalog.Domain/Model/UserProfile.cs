namespace NordicTrails.Catalog.Domain.Model;

public class UserProfile
{
    public required string Id { get; set; } 
    public required string DisplayName { get; set; } 
    public required string Email { get; set; }
    public required bool IsPayingMember { get; set; }
    public required bool IsAdmin { get; set; }
    public ICollection<Trail> CreatedTrails { get; set; } = new List<Trail>();
    public ICollection<CampingSpot> CreatedCampingSpots { get; set; } = new List<CampingSpot>();
    public List<Trail> savedTrails { get; set; } = [];
}
