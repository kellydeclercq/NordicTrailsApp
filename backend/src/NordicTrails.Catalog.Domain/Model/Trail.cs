using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Domain.Model;

public class Trail
{
    public int TrailId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string ShortDescription { get; set; } = string.Empty;
    public double DistanceInKm { get; set; }
    public DifficultyLevel Difficulty { get; set; }

    public double EstimatedHours => Math.Floor(DistanceInKm/3);
    public double EstimatedMinutes => Math.Round(((DistanceInKm / 3 - EstimatedHours) * 60));
    
    public string StartingPointLocation { get; set; } = string.Empty;
    
    //coordinates
    public decimal Longitude { get; init; } 
    public decimal Latitude { get; init; }

    // Azure BLOB link to gpx file
    public string GpxBlobName { get; set; } = string.Empty;

    public List<string> PicturesBlobNames { get; set; } = [];

    // IDENTITY SERVER LINK
    public string? CreatedByUserId { get; set; } 
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public List<CampingSpot> CampingSpots { get; set; } = [];

    
}
