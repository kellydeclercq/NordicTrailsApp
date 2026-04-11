using System.ComponentModel.DataAnnotations;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Persistence.Entities;

public class UserProfileEntity
{
    [Key]
    public required string Id { get; set; } // PK,  uit Identity Server 
    public required string DisplayName { get; set; } 
    public required string DisplayRole { get; set; }

    // Navigation properties
    public ICollection<TrailEntity> CreatedTrails { get; set; } = [];
    public ICollection<CampingSpotEntity> CreatedCampingSpots { get; set; } = [];
}