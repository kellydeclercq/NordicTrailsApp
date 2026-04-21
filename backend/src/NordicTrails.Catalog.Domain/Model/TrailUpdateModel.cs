namespace NordicTrails.Catalog.Domain.Model;

public class TrailUpdateModel
{
    public string Title { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public double DistanceInKm { get; set; }
}