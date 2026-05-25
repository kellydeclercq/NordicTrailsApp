using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts.campingspots;

public class CampingSpotResponseContract
{
    public int CampingSpotId { get; set; }
    public required string Name { get; set; } 
    public required string Description { get; set; }
    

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
    
    //identity server
    public string? CreatedByUserId { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
