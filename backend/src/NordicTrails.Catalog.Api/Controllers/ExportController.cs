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
        return result.Match<IActionResult>(
            file => File(file, "application/gpx+xml", fileName),
            dberror => StatusCode(500, dberror.Message),
            notFound => NotFound("Could not find requested GPX file.")
        );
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

        if (!isAdmin && !isPayingMember) return StatusCode(402, "You are not authorized to generate PDF.");
        var result = await exportService.GetTrailPdfAsync(trailId);
        var fileName = $"Trail_{trailId}+{Guid.NewGuid()}.pdf";

        return result.Match<IActionResult>(
            file => File(file, "application/pdf", fileName),
            pdfgeneratingfailed => StatusCode(500, pdfgeneratingfailed.Message),
            trailnotfound => NotFound("Error: " + trailnotfound.Message),
            dberror => StatusCode(500, dberror.Message)
        );

    }
    
}