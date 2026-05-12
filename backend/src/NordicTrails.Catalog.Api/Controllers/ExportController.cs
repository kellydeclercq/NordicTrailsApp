using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("export")]
public class ExportController(IExportService exportService, IUserService userService): ControllerBase
{
    
 
    [Authorize(Policy = "CatalogReadPolicy")]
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
        if (currentUserId == null) return Unauthorized("Login data from token is incomplete"); //als toke wel oke is maar geen (geldige) nameidentifier bevat
        
        bool isAdmin = User.IsInRole("admin");
        var user = await userService.GetUserByIdAsync(currentUserId);
        
        if (user == null) return NotFound($"User with id {currentUserId} not found.");
        var isPayingMember = user.IsPayingMember;

        if (isAdmin || isPayingMember) 
        {
            var pdfBytes = await exportService.GetTrailPdfAsync(trailId);
            if (pdfBytes == null) return StatusCode(500, "Error: Something went wrong while generating PDF");
            
            var fileName = $"Trail_{trailId}+{Guid.NewGuid()}.pdf";
            return File(pdfBytes, "application/pdf", fileName); 
            
        }
        
        return StatusCode(402, "You are not authorized to generate PDF.");
       
    }
    
}