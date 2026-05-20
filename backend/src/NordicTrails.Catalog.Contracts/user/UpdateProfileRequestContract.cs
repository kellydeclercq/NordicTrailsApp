using System.ComponentModel.DataAnnotations;

namespace NordicTrails.Catalog.Contracts.user;

public class UpdateProfileRequestContract
{
        [MinLength(3), MaxLength(30)]
        public string? DisplayName { get; set; }
        
        [MaxLength(20)]
        [RegularExpression(@"^(\+?[0-9\s\-()]+)?$")]
        public string? PhoneNumber { get; set; }
}