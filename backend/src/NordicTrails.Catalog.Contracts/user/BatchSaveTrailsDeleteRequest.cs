namespace NordicTrails.Catalog.Contracts.user;

public class BatchSaveTrailsDeleteRequest
{
    public required int[]  TrailIds { get; set; }
}