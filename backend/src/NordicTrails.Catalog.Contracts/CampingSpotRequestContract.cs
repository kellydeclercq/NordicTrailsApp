using System;
using Microsoft.AspNetCore.Http;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts;

public class CampingSpotRequestContract
{
    //TODO data attributen
    public required string Name { get; set; } 
    public required string Description { get; set; } 

    //address
    public string? AddressStreet { get; set; }
    public string? AddressHouseNumber { get; set; }
    public string? AddressPostalCode { get; set; }

    public string? TelephoneNumberCamping { get; set; }

    // Coordinates
    public required double Latitude { get; set; }
    public required double Longitude { get; set; }

    public required CampingType CampingType { get; set; }

    // BLOB link
    public List<IFormFile>? Pictures {get; set;}
    
    //identity server
    public required string CreatedByUserId { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
