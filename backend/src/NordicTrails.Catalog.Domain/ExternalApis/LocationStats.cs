using System.Text.Json.Serialization;

namespace NordicTrails.Catalog.Domain.ExternalApis;

public class LocationStats
{
    [JsonPropertyName("city")]
    public string? City { get; set; }
    [JsonPropertyName("locality")]
    public string? Locality { get; set; }
}