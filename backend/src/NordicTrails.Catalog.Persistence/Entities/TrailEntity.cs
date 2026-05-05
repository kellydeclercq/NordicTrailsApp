using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Persistence.Entities;

public class TrailEntity
{
    [Key]
    public int TrailId { get; set; } // PK 

    public string Title { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public double DistanceInKm { get; set; }
    public DifficultyLevel Difficulty { get; set; } // int in db!!!

    public string GpxBlobName { get; set; } = string.Empty;

    [Required]
    [MinLength(3), MaxLength(170)]
    public string StartingPointLocation { get; set; }
    
    //Coordinates
    [Required]
    [Precision(9, 6)]
    public decimal Latitude { get; set; }
    [Required]
    [Precision(9, 6)]
    public decimal  Longitude { get; set; }
    
    //  JSON array in Azure SQL?
    public List<string> PicturesBlobNames { get; set; } = []; 

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    

    // Identity Server User
    public string? CreatedByUserId { get; set; }  //FK
    public UserProfileEntity? CreatedByUser { get; set; } // Navigation Property

    // veel op veel relatie 
    public List<CampingSpotEntity> CampingSpots { get; set; } = [];
    public List<UserProfileEntity> SavedByUsers { get; set; } = [];
}