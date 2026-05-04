using System.Text.Json.Serialization;

namespace NordicTrails.Catalog.Domain.ExternalApis;

public class WeatherStats
{
    [JsonPropertyName("daily")]
    public DailyStats? Daily { get; set; }
   
}

public class DailyStats
{
    [JsonPropertyName("time")]
    public string[] Time { get; set; }
    [JsonPropertyName("weathercode")]
    public int[] WeatherCodes { get; set; }
    [JsonPropertyName("temperature_2m_max")]
    public double[] Temperature_2m_max { get; set; }
    [JsonPropertyName("temperature_2m_min")]
    public double[] Temperature_2m_min { get; set; }
}
