using System;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts;

public class CampingSpotRequestContract
{
    //TODO data attributen
    [MaxLength(40), MinLength(3)]
    public required string Name { get; set; } 
    [MaxLength(1000), MinLength(20)]
    public required string Description { get; set; } 

    //address
    [MaxLength(70)]
    public string? AddressStreet { get; set; }
    [MaxLength(10)]
    public string? AddressHouseNumber { get; set; }
    [MaxLength(10)]
    public string? AddressPostalCode { get; set; }
    [MaxLength(20)]
    public string? TelephoneNumberCamping { get; set; }

    // Coordinates
    [Range(-90.0, 90.0)]
    public required double Latitude { get; set; }
    [Range(-180.0, 180.0)]
    public required double Longitude { get; set; }

    public required CampingType CampingType { get; set; }

    // BLOB link
    public List<IFormFile>? Pictures {get; set;}
    
    //identity serverm: gets added in api call
    public string? CreatedByUserId { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
