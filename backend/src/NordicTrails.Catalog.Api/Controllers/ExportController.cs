using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("export")]
public class ExportController(ITrailService trailService, IExportService exportService): ControllerBase
{
    
    //TODO authorization toepassen!
    
    [HttpGet("gpx/{fileName}")]
    public async Task<IActionResult> GetGpxFileAsync(string fileName)
    {
        var result = await trailService.GetTrailGpxFileAsync(fileName);
        if (result == null) return NotFound();
        return File(result, "application/gpx+xml", fileName);
    }

    [HttpGet("{trailId}/pdf")]
    public async Task<IActionResult> ExportTrailPdfAsync(int trailId)
    {
        
            var pdfBytes = await exportService.GetTrailPdfAsync(trailId);
            if (pdfBytes == null) return NotFound("Something went wrong while generating PDF");
            var fileName = $"Trail_{trailId}+{Guid.NewGuid()}.pdf";
            return File(pdfBytes, "application/pdf", fileName); 
       
    }
}