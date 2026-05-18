using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("campingspots")]
public class CampingSpotController(ITrailService trailService) : ControllerBase
{
    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPost("{campingSpotId}/pictures")]
    public async Task<IActionResult> UploadPicturesToCampingspot(int campingSpotId, [FromForm] List<IFormFile> pictures)
    {
        var result =  await trailService.AddPicturesToCampingSpot(campingSpotId, pictures);
        if (result == null) return BadRequest("Uploading Pictures were not succesfull.");
        return Ok(result);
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
    [HttpPut("{campingSpotId}")]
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
        throw new NotImplementedException();
        //TODO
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