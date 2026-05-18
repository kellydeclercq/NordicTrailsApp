using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Http;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts;

public class CampingSpotUpdateRequestContract
{
   
    [JsonPropertyName("name")]
    public required string Name { get; set; } 
    [JsonPropertyName("description")]
    public required string Description { get; set; } 
    

}