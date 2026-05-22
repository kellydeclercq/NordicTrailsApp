using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("campingspots")]
public class CampingSpotController(ITrailService trailService) : ControllerBase
{
    
  
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPut("{trailID}/add/{campingspotId}")]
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
        if (result == null) return BadRequest($"Uploading Campingspot was not succesfull or trail with trailid {trailId} could not be found.");
        return CreatedAtAction(nameof(GetCampingSpotById), new {campingSpotId = result.CampingSpotId}, result);
    }

    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpDelete("{campingSpotId}")]
    public async Task<IActionResult> DeleteCampingspot(int campingSpotId)
    {
        var result = await trailService.DeleteCampingSpot(campingSpotId);
        if (!result) return NotFound($"Campingspot with ID {campingSpotId} could not be found or deleted.");
        return NoContent();
    }

    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPatch("{campingSpotId}")]
    public async Task<IActionResult> UpdateCampingspot(int campingSpotId, [FromBody] CampingSpotUpdateRequestContract request)
    {
        var result = await trailService.UpdateCampingSpotById(campingSpotId, request);
        if (result == null) return NotFound($"Campingspot with ID {campingSpotId} could not be found or updated.");
        return Ok(result);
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
        var campingspots = await trailService.GetAllCampingspots();
        if (campingspots == null) return StatusCode(500, "Server was not reachable.");
        if (!campingspots.Any()) return  NotFound("No campingspot found.");
       
        return Ok(campingspots);
    }
    
    
}