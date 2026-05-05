using NordicTrails.Catalog.Domain.ExternalApis;

namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface IExternalApiService
{
    Task<WeatherStats?> GetWeatherStats(decimal trailLatitude, decimal trailLongitude);
    Task<string?> GetAccurateLocationByCoordinates(decimal requestLatitude, decimal requestLongitude);
}