using Microsoft.AspNetCore.Http;
using NordicTrails.Catalog.Domain.Errors;
namespace NordicTrails.Catalog.Domain.Interfaces_pers;
using OneOf;

public interface IBlobTrailRepository
{
    Task<bool> WriteBlobAsync(IFormFile gpx, string fileName, string type);
    Task<OneOf<byte[],DatabaseError, FileNotFoundError>> ReadBlobAsync(string fileName, string type);
    Task<List<string>> WriteMultipleBlobsAsync(List<IFormFile> blobs,  string type);
    Task<bool> DeletePictures(List<string> trailPicturesBlobNames, string container);
    Task<bool> DeleteGpxFile(string trailGpxBlobName);
}
