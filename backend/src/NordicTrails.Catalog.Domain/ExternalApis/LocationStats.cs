using System.Text.Json.Serialization;

namespace NordicTrails.Catalog.Domain.ExternalApis;

public class LocationStats
{
    [JsonPropertyName("city")]
    public required string City { get; set; }
    [JsonPropertyName("locality")]
    public required string Locality { get; set; }
    [JsonPropertyName("latitude")]
    public required double Latitude { get; set; }
    [JsonPropertyName("longitude")]
    public required double Longitude { get; set; }
}