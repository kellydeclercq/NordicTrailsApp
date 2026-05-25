using System.Text.Json.Serialization;

namespace NordicTrails.Catalog.Domain.ExternalApis;

public class WeatherStats
{
    [JsonPropertyName("daily")]
    public required DailyStats Daily { get; set; }
   
}

public class DailyStats
{
    [JsonPropertyName("time")]
    public required string[] Time { get; set; }
    [JsonPropertyName("weathercode")]
    public required int[] WeatherCodes { get; set; }
    [JsonPropertyName("temperature_2m_max")]
    public required double[] Temperature_2m_max { get; set; }
    [JsonPropertyName("temperature_2m_min")]
    public required double[] Temperature_2m_min { get; set; }
}
