namespace NordicTrails.Catalog.Domain.Interfaces;

public interface IExportService
{
    Task<byte[]?> GetTrailPdfAsync(int trailId);
    Task<byte[]?> GetTrailGpxFileAsync(string fileName);
}