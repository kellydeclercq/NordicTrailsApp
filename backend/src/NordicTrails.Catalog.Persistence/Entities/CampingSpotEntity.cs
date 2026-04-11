using System.ComponentModel.DataAnnotations;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Persistence.Entities
{
    public class CampingSpotEntity
    {
        [Key]
        public int CampingSpotId { get; set; } // PK

        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;

        public string? AddressStreet { get; set; }
        public string? AddressHouseNumber { get; set; }
        public string? AddressPostalCode { get; set; }
        public string? TelephoneNumberCamping { get; set; }

        public double Latitude { get; set; }
        public double Longitude { get; set; }
        public CampingType CampingType { get; set; } // INT in database

        public List<string> PhotoIds { get; set; } = []; // JSON array in EF Core 8+ ?

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        

       // Identity Server User
        public string? CreatedByUserId { get; set; } //FK
        public UserProfileEntity? CreatedByUser { get; set; } // Nav

        // N-N relatie terug naar Trails
        public List<TrailEntity> Trails { get; set; } = [];
    }
}