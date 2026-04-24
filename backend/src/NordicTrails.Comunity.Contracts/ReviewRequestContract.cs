using System.ComponentModel.DataAnnotations;

namespace NordicTrails.Comunity.Contracts;

public class ReviewRequestContract
{
    
    [Required(ErrorMessage = "UserDisplayName is mandatory")]
    public string UserDisplayName { get; set; } = string.Empty;
    
    [Required(ErrorMessage = "Rating is mandatory")]
    [Range(1,5)]
    public int Rating { get; set; }  // 1-5
    
    
    [Required(ErrorMessage = "Text cannot be more than 50 characters long")]
    [MaxLength(100)]
    public string Text { get; set; } = string.Empty;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}