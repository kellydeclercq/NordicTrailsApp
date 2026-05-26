using System.Net.Http.Json;
using System.Text.Json;
using NordicTrails.Catalog.Domain.ExternalApis;
using NordicTrails.Catalog.Domain.Interfaces_pers;

namespace NordicTrails.Catalog.Infrastructure.ExternalApis;

public class ExternalApiService(HttpClient httpClient): IExternalApiService
{
    public async Task<WeatherStats?> GetWeatherStats(decimal trailLatitude, decimal trailLongitude)
    {
        try
        {
            var url =
                FormattableString.Invariant
                    ($"https://api.open-meteo.com/v1/forecast?latitude={trailLatitude}&longitude={trailLongitude}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto");
            var response = await httpClient.GetFromJsonAsync<WeatherStats>(url);
            return response;
        }
        catch (HttpRequestException e ) { return null; }
        catch (JsonException)        { return null; }
        catch (TaskCanceledException){ return null; }
       
    }

    public async Task<string> GetAccurateLocationByCoordinates(decimal requestLatitude, decimal requestLongitude)
    {
        if (requestLatitude is 0 or < -90 or > 90) return string.Empty;
        if (requestLongitude is 0 or < -180 or > 180) return string.Empty;
        
        //notation coordinates forcing, otherwise api doesnt understand and returns current location.
        var url =
            FormattableString.Invariant(
                $"https://api.bigdatacloud.net/data/reverse-geocode-client?latitude={requestLatitude}&longitude={requestLongitude}&localityLanguage=en");
        try
        {
            var response = await httpClient.GetFromJsonAsync<LocationStats>(url);
            if (response == null) return string.Empty;

            // als de teruggegeven coördinaten ver afwijken van wat gestuurd is, gebruikt API zijn eigen locatie
            // dit voorkomt dit
            var latDiff = Math.Abs((double)requestLatitude  - response.Latitude);
            var lonDiff = Math.Abs((double)requestLongitude - response.Longitude);
            if (latDiff > 1.0 || lonDiff > 1.0) return string.Empty;

            return response.City; //als response neit null is zijn deze gegevens met zekerheid aanwezig 
        }//mogelijke exceptions
        catch (HttpRequestException e) { Console.WriteLine(e.Message); return string.Empty; }
        catch (JsonException e)        { Console.WriteLine(e.Message); return string.Empty; }
        catch (TaskCanceledException e){ Console.WriteLine(e.Message); return string.Empty; }
    }
}