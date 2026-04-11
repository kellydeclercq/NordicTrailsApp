using NordicTrails.Shared.Enum;
using Microsoft.AspNetCore.Http;
using System.Reflection.Metadata;
namespace NordicTrails.Catalog.Contracts;


public class TrailRequestContract
{
    public required string Title { get; set; } = string.Empty;

    public string ShortDescription { get; set; } = string.Empty;
    public required double DistanceInKm { get; set; }
    public required DifficultyLevel Difficulty { get; set; }

    // Azure BLOB link to gpx file
    public required IFormFile GpxFile { get; set; }

    public List<IFormFile>? Pictures {get; set;}

    // IDENTITY SERVER LINK
    public string CreatedByUserId { get; set; } = string.Empty;
    //TODO op te lossen later met identity server, nu even string. Anders niet veilig omdat iedereen user zomaar kan meegeven.

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;


}
