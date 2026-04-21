using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Domain.Model;

public class CampingSpotUpdateModel
{
    public string Name { get; set; } 
    public string Description { get; set; } 
    
    public string? AddressStreet { get; set; }
    public string? AddressHouseNumber { get; set; }
    public string? AddressPostalCode { get; set; }

    public string? TelephoneNumberCamping { get; set; }
    
    public double Latitude { get; set; }
    public double Longitude { get; set; }

    public required CampingType CampingType { get; set; }
}