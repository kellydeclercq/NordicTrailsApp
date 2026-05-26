namespace NordicTrails.Catalog.Contracts.trails;

public class WeatherStatsReponseContract
{
    public required string[] Time { get; set; }
    public required int[] WeatherCodes { get; set; }
    public required double[] Temperature_2m_max { get; set; }
    public required double[] Temperature_2m_min { get; set; }
}