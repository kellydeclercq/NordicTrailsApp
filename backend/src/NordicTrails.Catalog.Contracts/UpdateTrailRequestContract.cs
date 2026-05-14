namespace NordicTrails.Catalog.Contracts;

public class UpdateTrailRequestContract
{
    public required int TrailId { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
}