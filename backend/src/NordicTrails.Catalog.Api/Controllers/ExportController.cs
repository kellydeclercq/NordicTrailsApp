using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("export")]
public class ExportController(IExportService exportService, IUserService userService): ControllerBase
{
    
 
   //[Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("gpx/{fileName}")]
    public async Task<IActionResult> GetGpxFileAsync(string fileName)
    {
        var result = await exportService.GetTrailGpxFileAsync(fileName);
        if (result == null) return NotFound("gpx file not found.");
        return File(result, "application/gpx+xml", fileName);
    }

    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{trailId}/pdf")]
    public async Task<IActionResult> ExportTrailPdfAsync(int trailId)
    {
        var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (currentUserId == null) return Forbid("You are not authorized to generate PDF.");
        //TODO is dit juiste boodscap om te returnen als we userid niet vinden?
        
        bool isAdmin = User.IsInRole("admin");
        var user = await userService.GetUserByIdAsync(currentUserId);
        if (user == null) return NotFound($"User with id {currentUserId} not found.");
        var isPayingMember = user.IsPayingMember;

        if (isAdmin || isPayingMember) 
        {
            var pdfBytes = await exportService.GetTrailPdfAsync(trailId);
            if (pdfBytes == null) return NotFound("Something went wrong while generating PDF");
            var fileName = $"Trail_{trailId}+{Guid.NewGuid()}.pdf";
            return File(pdfBytes, "application/pdf", fileName); 
            
        }
        
        return StatusCode(402, "You are not authorized to generate PDF."); // or Forbid 403?
       
    }
    
}