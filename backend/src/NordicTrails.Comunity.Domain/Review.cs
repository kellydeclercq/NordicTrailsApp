using System.ComponentModel.DataAnnotations;
using Newtonsoft.Json;

namespace NordicTrails.Comunity.Domain;

public class Review
{
    
    [JsonProperty("id")]
    public string Id { get; set; } = string.Empty; 
    
    [Required]
    [JsonProperty("targetId")]
    public string TargetId { get; set; } = string.Empty; // partition key
    
    [Required(ErrorMessage = "UserDisplayName is mandatory")]
    public string UserDisplayName { get; set; } = string.Empty;
    
    [Required(ErrorMessage = "Rating is mandatory")]
    [Range(1,5)]
    public int Rating { get; set; }  // 1-5
    
    
    [Required(ErrorMessage = "Text cannot be more than 50 characters long")]
    [MaxLength(100)]
    public string Text { get; set; } = string.Empty;
    
    public DateTime CreatedAt { get; set; } 
}