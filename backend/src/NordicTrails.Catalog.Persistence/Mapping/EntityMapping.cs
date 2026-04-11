using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Catalog.Persistence.Entities;

namespace NordicTrails.Catalog.Persistence.Mapping;

public static class EntityMapping
{
    public static TrailEntity AsEntity(this Trail trail)
    {
        return new TrailEntity
        {
            TrailId = trail.TrailId,
            Title = trail.Title,
            ShortDescription = trail.ShortDescription,
            DistanceInKm = trail.DistanceInKm,
            Difficulty = trail.Difficulty,
            GpxBlobName = trail.GpxBlobName,
            PicturesBlobNames = trail.PicturesBlobNames,
            CreatedAt = trail.CreatedAt,
            CreatedByUserId = trail.CreatedByUserId
            
        };
    }

    public static Trail AsModel(this TrailEntity trail)
    {
        return new Trail()
        {
            TrailId = trail.TrailId,
            Title = trail.Title,
            ShortDescription = trail.ShortDescription,
            DistanceInKm = trail.DistanceInKm,
            Difficulty = trail.Difficulty,
            GpxBlobName = trail.GpxBlobName,
            PicturesBlobNames = trail.PicturesBlobNames,
            CreatedByUserId = trail.CreatedByUser?.Id,
            CreatedAt = trail.CreatedAt,
            CampingSpots = trail.CampingSpots.Select(cp => cp.AsModel()).ToList()
        };
    }

    public static CampingSpot AsModel(this CampingSpotEntity trail)
    {
        return new CampingSpot()
        {
            CampingSpotId = trail.CampingSpotId,
            Name = trail.Name,
            Description = trail.Description,
            AddressStreet = trail.AddressStreet,
            AddressHouseNumber = trail.AddressHouseNumber,
            AddressPostalCode = trail.AddressPostalCode,
            TelephoneNumberCamping = trail.TelephoneNumberCamping,
            Longitude = trail.Longitude,
            Latitude = trail.Latitude,
            CampingType = trail.CampingType,
            PhotoIds = trail.PhotoIds,
            CreatedAt = trail.CreatedAt,
            CreatedByUserId = trail.CreatedByUserId
        };
    }

    public static CampingSpotEntity AsEntity(this CampingSpot trail)
    {
        return new()
        {
            CampingSpotId = trail.CampingSpotId,
            Name = trail.Name,
            Description = trail.Description,
            AddressStreet = trail.AddressStreet,
            AddressHouseNumber = trail.AddressHouseNumber,
            AddressPostalCode = trail.AddressPostalCode,
            TelephoneNumberCamping = trail.TelephoneNumberCamping,
            Longitude = trail.Longitude,
            Latitude = trail.Latitude,
            CampingType = trail.CampingType,
            PhotoIds = trail.PhotoIds,
            CreatedAt = trail.CreatedAt,
            CreatedByUserId = trail.CreatedByUserId,
        };
    }

}