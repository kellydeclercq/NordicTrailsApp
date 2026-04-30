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

    // Azure BLOB link to gpx file
    public string GpxBlobName { get; set; } = string.Empty;

    public List<string> PicturesBlobNames { get; set; } = [];

    // IDENTITY SERVER LINK
    public string? CreatedByUserId { get; set; } = string.Empty; //TODO beter om object bij te houden?
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public List<CampingSpot> CampingSpots { get; set; } = [];

    
}
