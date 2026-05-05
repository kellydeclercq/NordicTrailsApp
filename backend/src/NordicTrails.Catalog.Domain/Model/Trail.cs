using NordicTrails.Shared.Enum;
using QuestPDF.Infrastructure;

namespace NordicTrails.Catalog.Domain.Model;

public class Trail
{
    public int TrailId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string ShortDescription { get; set; } = string.Empty;
    public double DistanceInKm { get; set; }
    public DifficultyLevel Difficulty { get; set; }
    
    public string StartingPointLocation { get; set; }
    
    //coordinates
    public decimal Longitude { get; init; } 
    public decimal Latitude { get; init; }

    // Azure BLOB link to gpx file
    public string GpxBlobName { get; set; } = string.Empty;

    public List<string> PicturesBlobNames { get; set; } = [];

    // IDENTITY SERVER LINK
    public string? CreatedByUserId { get; set; } = string.Empty; //TODO nog afdwingen in frontend bij aanmaken trail!
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public List<CampingSpot> CampingSpots { get; set; } = [];

    
}
