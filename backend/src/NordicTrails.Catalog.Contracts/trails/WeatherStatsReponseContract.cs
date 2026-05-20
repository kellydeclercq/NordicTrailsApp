namespace NordicTrails.Catalog.Contracts.trails;

public class WeatherStatsReponseContract
{
    public string[] Time { get; set; }
    public int[] WeatherCodes { get; set; }
    public double[] Temperature_2m_max { get; set; }
    public double[] Temperature_2m_min { get; set; }
}