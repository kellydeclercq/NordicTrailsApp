using Microsoft.AspNetCore.Http;
using NordicTrails.Shared.Enum;

namespace NordicTrails.Catalog.Contracts;

public class TrailUpdateRequestContract
{
    public required string Title { get; set; }
    public required string ShortDescription { get; set; }
    public required double DistanceInKm { get; set; }
}