using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.ExternalApis;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Shared.Enum;
namespace NordicTrails.Catalog.Domain.Mapping;

public static class TrailMapping
{

    public static Trail MapToModel(this TrailRequestContract request)
    {
        return new Trail
        {
            Title = request.Title,
            ShortDescription = request.ShortDescription,
            DistanceInKm = request.DistanceInKm,
            Difficulty = request.Difficulty,
            CreatedByUserId = request.CreatedByUserId,
            CreatedAt = request.CreatedAt,
            Latitude = request.Latitude,
            Longitude = request.Longitude,
        };
    } 
    
    public static TrailResponseContract MapToResponseContract(this Trail model)
    {
        return new TrailResponseContract
        {
            TrailId = model.TrailId,
            Title = model.Title,
            ShortDescription = model.ShortDescription,
            DistanceInKm = model.DistanceInKm,
            Difficulty = model.Difficulty,
            GpxBlobName = model.GpxBlobName,
            PicturesBlobNames = model.PicturesBlobNames,
            CreatedByUserId = model.CreatedByUserId,
            CreatedAt = model.CreatedAt,
            CampingSpots = model.CampingSpots.Select(cp => cp.AsContract()).ToList(),
            StartingPointLocation = model.StartingPointLocation,
        };
    }

    public static WeatherStatsReponseContract AsResponseContract(this WeatherStats weather)
    {
        return new WeatherStatsReponseContract()
        {
            Time = weather.Daily.Time,
            WeatherCodes = weather.Daily.WeatherCodes,
            Temperature_2m_max =  weather.Daily.Temperature_2m_max,
            Temperature_2m_min = weather.Daily.Temperature_2m_min,
        };



    }

    public static CampingSpotResponseContract  AsContract(this CampingSpot request)
    {
        return new CampingSpotResponseContract
        {
            CampingSpotId = request.CampingSpotId,
            Name = request.Name,
            Description = request.Description,
            AddressStreet = request.AddressStreet,
            AddressHouseNumber = request.AddressHouseNumber,
            AddressPostalCode = request.AddressPostalCode,
            TelephoneNumberCamping = request.TelephoneNumberCamping,
            Latitude = request.Latitude,
            Longitude = request.Longitude,
            CampingType = request.CampingType,
            PhotoIds = request.PhotoIds,
            CreatedByUserId = request.CreatedByUserId,
            CreatedAt = request.CreatedAt
        };
    }

    public static CampingSpot AsModel(this CampingSpotRequestContract model)
    {
        //TODO checken!
        return new CampingSpot()
        {
            Name = model.Name,
            Description = model.Description,
            AddressStreet = model.AddressStreet,
            AddressHouseNumber = model.AddressHouseNumber,
            AddressPostalCode = model.AddressPostalCode,
            TelephoneNumberCamping = model.TelephoneNumberCamping,
            Latitude = model.Latitude,
            Longitude = model.Longitude,
            CampingType = model.CampingType,
            CreatedByUserId = model.CreatedByUserId,
            CreatedAt = model.CreatedAt
        };
    }

    public static TrailUpdateModel AsModel(this TrailUpdateRequestContract request)
    {
        return new TrailUpdateModel
        {
            Title = request.Title,
            ShortDescription = request.ShortDescription,
            DistanceInKm = request.DistanceInKm,
        };
    }

    public static CampingSpotUpdateModel AsModel(this CampingSpotUpdateRequestContract request)
    {
        return new CampingSpotUpdateModel
        {
            Name = request.Name,
            Description = request.Description,
            AddressStreet = request.AddressStreet,
            AddressHouseNumber = request.AddressHouseNumber,
            AddressPostalCode = request.AddressPostalCode,
            TelephoneNumberCamping = request.TelephoneNumberCamping,
            Latitude = request.Latitude,
            Longitude = request.Longitude,
            CampingType = request.CampingType,
        };
    }
    
}
