using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;
using QuestPDF.Fluent;
using OneOf;
namespace NordicTrails.Catalog.Domain.Services;

public class ExportService(ISqlTrailRepository repo, IBlobTrailRepository blobRepo): IExportService
{
    public async Task<OneOf<byte[],GeneratingPdfFailed,TrailNotFoundError, DatabaseError>> GetTrailPdfAsync(int trailId)
    {
        var trail = await repo.GetTrailByIdAsync(trailId);
    
        if (trail == null)
        {
            return new TrailNotFoundError("Trail not found", "Could not find trail");
        }
    
        var pictureBytesList = new List<byte[]>();

        if (trail.PicturesBlobNames.Count != 0)
        {
            var coverPhotoName = trail.PicturesBlobNames.First();
            var blobResult = await blobRepo.ReadBlobAsync(coverPhotoName, "fotos");
        
            // TryPickT0 kijkt of het eerste type (0) aanwezig is
            if (blobResult.TryPickT0(out var imageBytes, out var errors))
            {
                pictureBytesList.Add(imageBytes);
            }
            else //error
            {
                if (errors.TryPickT0(out var dbError, out var notFoundError))
                {
                    return dbError; 
                }
            
                // anders: AFileNotFoundError.
                Console.WriteLine($"picture {coverPhotoName} not found in blob.");
                
            }
        }

        try
        {
            var document = new TrailDocument(trail, pictureBytesList);
            return document.GeneratePdf(); 
        }
        catch (Exception)
        {
            return new GeneratingPdfFailed("pdfError", "Failed to generate pdf.");
        }
    }
    
    public async Task<OneOf<byte[],DatabaseError, FileNotFoundError>> GetTrailGpxFileAsync(string fileName)
    {
        return await blobRepo.ReadBlobAsync(fileName, "gpx");
    }
}