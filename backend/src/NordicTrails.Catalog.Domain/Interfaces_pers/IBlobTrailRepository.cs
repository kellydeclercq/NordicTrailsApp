using NordicTrails.Catalog.Domain.Model;
namespace NordicTrails.Catalog.Domain.Interfaces_pers;

public interface IBlobTrailRepository
{
    Task WriteBlobAsync(Stream content, string fileName, string type);
    Task<byte[]?> ReadBlobAsync(string fileName, string type);
    Task<List<string>> WriteMultipleBlobsAsync(Dictionary<string, Stream> blobs,  string type);
    Task<bool> DeletePictures(List<string> trailPicturesBlobNames, string fotos);
    Task<bool> DeleteGpxFile(string trailGpxBlobName);
}
