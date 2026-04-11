

using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Domain.Model;

public class CampingSpot
{
    public int CampingSpotId { get; set; }

    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    //address
    public string? AddressStreet { get; set; }
    public string? AddressHouseNumber { get; set; }
    public string? AddressPostalCode { get; set; }

    public string? TelephoneNumberCamping { get; set; }

    // Coordinates
    public double Latitude { get; set; }
    public double Longitude { get; set; }

    public CampingType CampingType { get; set; }

    // BLOB link
    public List<string> PhotoIds { get; set; } = [];
    
    //TODO identity server
    public string? CreatedByUserId { get; set; } 
    //can be empty when user is deleted

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
