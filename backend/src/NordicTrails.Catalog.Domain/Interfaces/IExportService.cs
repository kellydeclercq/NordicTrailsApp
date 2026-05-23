using NordicTrails.Catalog.Domain.Errors;
using OneOf;
namespace NordicTrails.Catalog.Domain.Interfaces;

public interface IExportService
{
    Task<OneOf<byte[],GeneratingPdfFailed,TrailNotFoundError, DatabaseError>> GetTrailPdfAsync(int trailId);
    Task<OneOf<byte[],DatabaseError, FileNotFoundError>> GetTrailGpxFileAsync(string fileName);
}