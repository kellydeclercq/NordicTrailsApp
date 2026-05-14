namespace NordicTrails.Catalog.Domain.Model;

public class TrailUpdateModel
{
    public int TrailId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
}