using Microsoft.AspNetCore.Http;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts;

public class CampingSpotUpdateRequestContract
{
   
    public required string Name { get; set; } 
    public required string Description { get; set; } 
    
    public string? AddressStreet { get; set; }
    public string? AddressHouseNumber { get; set; }
    public string? AddressPostalCode { get; set; }

    public string? TelephoneNumberCamping { get; set; }
    
    public required double Latitude { get; set; }
    public required double Longitude { get; set; }

    public required CampingType CampingType { get; set; }

}