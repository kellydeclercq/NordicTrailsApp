using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("campingspots")]
public class CampingSpotController(ITrailService trailService) : ControllerBase
{
    
  
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPut("{trailId}/add/{campingspotId}")]
    public async Task<IActionResult> AddCampingspotToTrail(int trailId, int campingspotId)
    {
        var response = await trailService.AddCampingspotToTrail(trailId, campingspotId);
        return response.Match<IActionResult>(
            success => NoContent(), 
            trailNotFound => NotFound(trailNotFound.Message),
            campingspotNotFound => NotFound(campingspotNotFound.Message),
            dbError => StatusCode(500, dbError.Message)
        );
    }
    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPost("trail/{trailId}")]
    public async Task<IActionResult> CreateCampingspotAsync(int trailId, [FromForm] CampingSpotRequestContract request)
    {
        var currentUserId = User.FindFirst("sub")?.Value 
                            ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if(string.IsNullOrWhiteSpace(currentUserId)) return  BadRequest("User not found.");
        request.CreatedByUserId = currentUserId;
        
        var result = await trailService.CreateCampingSpot(trailId, request);
        return result.Match<IActionResult>(
            cp => CreatedAtAction(nameof(GetCampingSpotById), new {campingSpotId = cp.CampingSpotId}, cp),
            trnotfound => NotFound($"Could not find trail with id {trailId}"),
            dberror => StatusCode(500, dberror.Message),
            blobError => StatusCode(500, blobError.Message)
            );
    }

    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpDelete("{campingSpotId}")]
    public async Task<IActionResult> DeleteCampingspot(int campingSpotId)
    {
        var result = await trailService.DeleteCampingSpot(campingSpotId);

        return result.Match<IActionResult>(
            notfound => NotFound(notfound.Message),
            deleted => NoContent(),
            dberror => StatusCode(500, dberror.Message)
        );

    }

    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPatch("{campingSpotId}")]
    public async Task<IActionResult> UpdateCampingspot(int campingSpotId, [FromBody] CampingSpotUpdateRequestContract request)
    {
        var result = await trailService.UpdateCampingSpotById(campingSpotId, request);

        return result.Match<IActionResult>(
            cp => Ok(cp),
            notfound => NotFound(notfound.Message),
            nothingChanged => Ok(new { message = nothingChanged.Message }),
            databaseError => StatusCode(500, databaseError.Message)
        );
    }

    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{campingSpotId}")]
    public async Task<IActionResult> GetCampingSpotById(int campingSpotId)
    {
        var result = await  trailService.GetCampingSpotById(campingSpotId);
        if (result == null) return NotFound($"Campingspot with id {campingSpotId} could not be found.");
        return Ok(result);
    }
    
    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet]
    public async Task<IActionResult> GetAllCampingspots()
    {
        var result = await trailService.GetAllCampingspots();
        return result.Match<IActionResult>(
            cps => Ok(cps),
            notfound => NotFound(notfound.Message),
            databaseError => StatusCode(500, databaseError.Message)
        );
    }
    
    
}