using Microsoft.AspNetCore.Http;
using NordicTrails.Catalog.Domain.Model;
namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface IBlobTrailRepository
{
    Task<bool> WriteBlobAsync(IFormFile gpx, string fileName, string type);
    Task<byte[]?> ReadBlobAsync(string fileName, string type);
    Task<List<string>> WriteMultipleBlobsAsync(List<IFormFile> blobs,  string type);
    Task<bool> DeletePictures(List<string> trailPicturesBlobNames, string fotos);
    Task<bool> DeleteGpxFile(string trailGpxBlobName);
}
