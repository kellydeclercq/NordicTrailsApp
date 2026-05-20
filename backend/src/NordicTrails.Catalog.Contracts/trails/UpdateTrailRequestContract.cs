namespace NordicTrails.Catalog.Contracts.trails;

public class UpdateTrailRequestContract
{
    public required int TrailId { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
}