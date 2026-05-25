using System.ComponentModel.DataAnnotations;

namespace NordicTrails.Catalog.Contracts.trails;

public class UpdateTrailRequestContract
{
    public required int TrailId { get; set; }
    
    [MinLength(3), MaxLength(30)]
    [Required]
    public required string Title { get; set; }
    
    [MaxLength(10000)]
    [Required]
    public required string Description { get; set; }
}