namespace NordicTrails.Catalog.Contracts;

public class ReviewRequestContract
{
        public string UserDisplayName { get; set; } = string.Empty;
        public int Rating { get; set; }
        public string Text { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
}