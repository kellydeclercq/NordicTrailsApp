namespace NordicTrails.Catalog.Contracts;

public class SaveTrailRequest
{
    public required string UserId { get; set; }
    public required int TrailId { get; set; }
}