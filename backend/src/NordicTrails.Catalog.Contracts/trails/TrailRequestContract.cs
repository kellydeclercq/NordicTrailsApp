using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts.trails;


public class TrailRequestContract
{
    [MinLength(3), MaxLength(30)]
    [Required]
    public required string Title { get; set; } = string.Empty;

    [MaxLength(10000)]
    [Required]
    public required string ShortDescription { get; set; }
    
    [Range(0.01, double.MaxValue)]
    public required double DistanceInKm { get; set; }
    public required DifficultyLevel Difficulty { get; set; }
    
    //coordinates
    [Range(-90.0, 90.0)]
    [Required]
    public decimal Latitude { get; set; }
    [Range(-180.0, 180.0)]
    [Required]
    public decimal Longitude { get; set; }
    

    // Azure BLOB link to gpx file
    public required IFormFile GpxFile { get; set; }

    [Length(1, 5, ErrorMessage = "You must have at least 1 and max 5 pictures")]
    public required List<IFormFile> Pictures {get; set;} 
    

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;


}
