using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Persistence.Entities;

public class UserProfileEntity
{
    [Key]
    public required string Id { get; set; } // PK,  uit Identity Server 
    public required string DisplayName { get; set; } 
    public required string Email { get; set; }
    public required bool IsPayingMember { get; set; }
    public required bool IsAdmin { get; set; }

    [InverseProperty("SavedByUsers")] 
    public List<TrailEntity> SavedTrails { get; set; } = [];

    // Navigation properties
    
    [InverseProperty("CreatedByUser")]
    public ICollection<TrailEntity> CreatedTrails { get; set; } = [];
    public ICollection<CampingSpotEntity> CreatedCampingSpots { get; set; } = [];
}