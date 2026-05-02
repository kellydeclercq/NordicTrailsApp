using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;
using QuestPDF.Fluent;

namespace NordicTrails.Catalog.Domain.Services;

public class ExportService(ISqlTrailRepository repo, IBlobTrailRepository blobRepo): IExportService
{
    public async Task<byte[]?> GetTrailPdfAsync(int trailId)
    {
        var trail = await repo.GetTrailByIdAsync(trailId);
        
        if (trail == null)
        {
            return null;
        }
        
        var pictureBytesList = new List<byte[]>();

        if (trail.PicturesBlobNames.Count != 0)
        {
            var coverPhotoName = trail.PicturesBlobNames.First();
            byte[]? imageBytes = await blobRepo.ReadBlobAsync(coverPhotoName, "fotos"); 
            if (imageBytes != null && imageBytes.Length > 0) pictureBytesList.Add(imageBytes);
        }

        try
        {
            var document = new TrailDocument(trail, pictureBytesList);
            var pdfBytes = document.GeneratePdf();

            return pdfBytes;
        }
        catch (Exception e)
        {
            return null; //TODO beter afhandelen?
        }
    }
    
    public async Task<byte[]?> GetTrailGpxFileAsync(string fileName)
    {
        return await blobRepo.ReadBlobAsync(fileName, "gpx");
    }
}