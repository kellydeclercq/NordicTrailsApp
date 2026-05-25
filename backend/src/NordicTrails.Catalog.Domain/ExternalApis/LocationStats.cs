using System.Text.Json.Serialization;

namespace NordicTrails.Catalog.Domain.ExternalApis;

public class LocationStats
{
    [JsonPropertyName("city")]
    public string? City { get; set; }
    [JsonPropertyName("locality")]
    public string? Locality { get; set; }
    [JsonPropertyName("latitude")]
    public double Latitude { get; set; }
    [JsonPropertyName("longitude")]
    public double Longitude { get; set; }
}