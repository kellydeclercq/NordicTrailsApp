namespace NordicTrails.Catalog.Contracts.trails;

public class ReviewDto
{
        public required string Id {get; set;}
        public required string UserDisplayName { get; set; } = string.Empty;
        public required int Rating { get; set; }
        public required string Text { get; set; } = string.Empty;
        public required DateTime CreatedAt { get; set; }
}