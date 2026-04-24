namespace NordicTrails.Comunity.Contracts;

public class ReviewResponseContract
{
    public string Id { get; set; } = string.Empty; 
    public string UserDisplayName { get; set; } = string.Empty;
    public int Rating { get; set; }  // 1-5
    public string Text { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } 
}