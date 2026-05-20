using System.Text.Json.Serialization;

namespace NordicTrails.Catalog.Contracts.campingspots;

public class CampingSpotUpdateRequestContract
{
   
    [JsonPropertyName("name")]
    public required string Name { get; set; } 
    [JsonPropertyName("description")]
    public required string Description { get; set; } 
    

}