using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Persistence.Entities;

public class TrailEntity
{
    [Key]
    public int TrailId { get; set; } // PK 

    [Required]
    [MaxLength(30)]
    [MinLength(3)]
    public required string Title { get; set; }

    [MaxLength(10000)]
    [Required]
    public required string ShortDescription { get; set; } 

    [Range(0.01, double.MaxValue)]
    [Required]
    public double DistanceInKm { get; set; }
    
    [Required]
    public DifficultyLevel Difficulty { get; set; } 

    public required string GpxBlobName { get; set; }

    [Required]
    [MaxLength(170)]
    [MinLength(3)]
    public string StartingPointLocation { get; set; }
    
    [Required]
    [Range(-90, 90)] 
    [Precision(9, 6)]
    public decimal Latitude { get; set; }
    
    [Required]
    [Range(-180, 180)]
    [Precision(9, 6)]
    public decimal Longitude { get; set; }
    
    public List<string> PicturesBlobNames { get; set; } = []; 

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    

    // Identity Server User
    public string? CreatedByUserId { get; set; }  //FK
    public UserProfileEntity? CreatedByUser { get; set; } // Navigation Property

    // veel op veel relatie 
    public List<CampingSpotEntity> CampingSpots { get; set; } = [];
    public List<UserProfileEntity> SavedByUsers { get; set; } = [];
}