using NordicTrails.Shared.Enum;


namespace NordicTrails.Catalog.Contracts;

public class TrailResponseContract
{
    public int TrailId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string ShortDescription { get; set; } = string.Empty;
    public double DistanceInKm { get; set; }
    public DifficultyLevel Difficulty { get; set; }

    // Azure BLOB link to gpx file
    public string? GpxBlobName { get; set; }
    
    public List<string> PicturesBlobNames { get; set; }

    // IDENTITY SERVER LINK
    public string CreatedByUserId { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // N-N relationship
    public ICollection<CampingSpotResponseContract> CampingSpots { get; set; } = [];

}
