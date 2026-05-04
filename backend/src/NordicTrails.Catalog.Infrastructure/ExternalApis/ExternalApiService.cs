using System.Net.Http.Json;
using NordicTrails.Catalog.Domain.ExternalApis;
using NordicTrails.Catalog.Domain.Interfaces_pers;

namespace NordicTrails.Catalog.Infrastructure.ExternalApis;

public class ExternalApiService(HttpClient httpClient): IExternalApiService
{
    public async Task<WeatherStats?> GetWeatherStats(decimal trailLatitude, decimal trailLongitude)
    {
        var url =
            FormattableString.Invariant
                ($"https://api.open-meteo.com/v1/forecast?latitude={trailLatitude}&longitude={trailLongitude}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto");
        var response = await httpClient.GetFromJsonAsync<WeatherStats>(url);
        return response;
    }
}