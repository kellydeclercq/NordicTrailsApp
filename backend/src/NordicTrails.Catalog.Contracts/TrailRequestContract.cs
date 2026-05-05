using System.ComponentModel.DataAnnotations;
using NordicTrails.Shared.Enum;
using Microsoft.AspNetCore.Http;
using System.Reflection.Metadata;
namespace NordicTrails.Catalog.Contracts;


public class TrailRequestContract
{
    public required string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string ShortDescription { get; set; } = string.Empty;
    
    [Range(0.01, double.MaxValue)]
    public required double DistanceInKm { get; set; }
    public required DifficultyLevel Difficulty { get; set; }
    
    //coordinates
    public decimal Latitude { get; set; }
    public decimal Longitude { get; set; }
    //TODO make sure frontend gives these in contract

    // Azure BLOB link to gpx file
    public required IFormFile GpxFile { get; set; }

    public required List<IFormFile> Pictures {get; set;}

    // IDENTITY SERVER LINK
    public required string CreatedByUserId { get; set; } = string.Empty;
    //TODO op te lossen later met identity server, nu even string. Anders niet veilig omdat iedereen user zomaar kan meegeven.

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;


}
