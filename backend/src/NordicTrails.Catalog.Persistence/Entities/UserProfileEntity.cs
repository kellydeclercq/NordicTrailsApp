using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Persistence.Entities;

public class UserProfileEntity
{
    [Key]
    public required string Id { get; set; } // PK,  uit Identity Server 
    
    [MaxLength(50), MinLength(3)] //TODO afdwingen frontend
    public string? DisplayName { get; set; } 
    public required bool IsPayingMember { get; set; }
    
    [MaxLength(15), MinLength(5)] //depending on country but whatever in this case
    public string? PhoneNumber { get; set; }
 

    [InverseProperty("SavedByUsers")] 
    public List<TrailEntity> SavedTrails { get; set; } = [];

    // Navigation properties
    
    [InverseProperty("CreatedByUser")]
    public ICollection<TrailEntity> CreatedTrails { get; set; } = [];
    public ICollection<CampingSpotEntity> CreatedCampingSpots { get; set; } = [];
}