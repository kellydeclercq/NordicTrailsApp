using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts.trails;

public class TrailResponseContract
{
    public int TrailId { get; init; }

    public string Title { get; set; } = string.Empty;

    public string ShortDescription { get; set; } = string.Empty;
    public double DistanceInKm { get; set; }
    public DifficultyLevel Difficulty { get; set; }
    public required string StartingPointLocation { get; set; }
    public double EstimatedHours { get; set; }
    public double EstimatedMinutes { get; set; }

    //  BLOB 
    public string? GpxBlobName { get; set; }
    
    public required List<string> PicturesBlobNames { get; set; }

    // identity server
    public string? CreatedByUserId { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    // reviews

    public List<ReviewDto>?  Reviews { get; set; }

    public ICollection<CampingSpotResponseContract> CampingSpots { get; set; } = [];
    
    //weatherr
    public WeatherStatsReponseContract? WeatherStats { get; set; }

}
