using System.ComponentModel.DataAnnotations;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Persistence.Entities
{
    public class CampingSpotEntity
    {
        [Key]
        public int CampingSpotId { get; set; } // PK

        [Required]
        [MaxLength(40)]
        [MinLength(3)]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        [MaxLength(10000)]
        [MinLength(20)]
        public string Description { get; set; } = string.Empty;
        
        [MaxLength(70)]
        public string? AddressStreet { get; set; }
        [MaxLength(10)]
        public string? AddressHouseNumber { get; set; }
        [MaxLength(10)]
        public string? AddressPostalCode { get; set; }
        [MaxLength(25)]
        public string? TelephoneNumberCamping { get; set; }

        [Range(-90.0, 90.0)]
        public double Latitude { get; set; }

        [Range(-180.0, 180.0)]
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