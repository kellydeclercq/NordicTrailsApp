using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;


namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("trails")]
public class TrailController(ITrailService trailService, IHttpClientFactory clientFactory, IOptions<CommunityApiOptions> communityOptions) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAllTrails([FromQuery] int page = 1, [FromQuery] int pageSize = 8, [FromQuery] string? search = null)
    {
        var trailList = await trailService.GetAllTrailsPaginated(page, pageSize, search);
        if (trailList == null || trailList.Count < 1) return Ok(new List<Trail>());
        return Ok(trailList);
    }
    
    [HttpPost]
    public async Task<IActionResult> CreateTrail([FromForm] TrailRequestContract request)
    {
        if (request.GpxFile == null || request.GpxFile.Length == 0) return BadRequest("A GPX file is required.");
        if (request.Pictures == null || !request.Pictures.Any()) return BadRequest("No Pictures were added.");
        
        var result = await trailService.CreateTrailAsync(request);

        if (result == null) return BadRequest("Uploading Trail was not succesfull.");
        
        return CreatedAtAction(nameof(GetTrailById), new { id = result.TrailId}, result);
    }

    
    [HttpGet("{id}")]
    public async Task<IActionResult> GetTrailById(int id) //TODO testen
    {
        var trail = await trailService.GetTrailByIdAsync(id);
        if (trail == null) return NotFound("Trail not found.");
        
        // factory om een client te maken voor de HTTP call
        var httpClient = clientFactory.CreateClient();
        
        var baseUrl = communityOptions.Value.BaseUrl;
        var url = $"{baseUrl}/reviews/trails/{id}";

        var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
        List<ReviewDto>? reviews = new();

        try 
        {
            // CALL
            reviews = await httpClient.GetFromJsonAsync<List<ReviewDto>>(url, options) ?? new();
        }
        catch
        {
            reviews = []; //TODO can we return a message that reviews are not available or?
        }
        
        trail.Reviews = reviews;
        return Ok(trail);
    }

    [HttpGet("gpx/{fileName}")]
    public async Task<IActionResult> GetGpxFileAsync(string fileName)
    {
        var result = await trailService.GetTrailGpxFileAsync(fileName);
        if (result == null) return NotFound();
        return File(result, "application/gpx+xml", fileName);
    }
    
    [HttpGet("photos/{fileName}")]
    public async Task<IActionResult> GetPhotoBytesAsync(string fileName)
    {
        var picture = await trailService.GetBlobPictureAsync(fileName);
        return File(picture, "image/jpeg");
        //TODO nog fiksen dat enkel jpg binnen kan komen (voor nu)
    }

    [HttpPost("{trailID}/campingspots")]
    public async Task<IActionResult> CreateCampingspotAsync(int trailId, [FromForm] CampingSpotRequestContract request)
    {
        var result = await trailService.CreateCampingSpot(trailId, request);
        if (result == null) return BadRequest($"Uploading Campingspot was not succesfull or trail with trailid {trailId} could not be found.");
        return Ok(result);
    }
    
    //TODO method for adding campingSpot based on id of the campingspot (when campingspot is used multiple times)

    [HttpPost("{trailID}/pictures")]
    public async Task<IActionResult> UploadPicturesToTrail(int trailId, [FromForm] List<IFormFile> pictures)
    {
        var result =  await trailService.AddPicturesToTrail(trailId, pictures);
        if (result == null) return BadRequest("Uploading Pictures were not succesfull.");
        return Ok(result);
    }

    [HttpDelete("{trailId}")]
    public async Task<IActionResult> DeleteTrail(int trailId)
    {
        var result = await trailService.DeleteTrail(trailId);
        if (!result) return NotFound($"Trail with ID {trailId} could not be found or deleted.");
        return NoContent();
    }

    [HttpPut("{trId}")]
    public async Task<IActionResult> UpdateTrail(int trId, [FromBody] TrailUpdateRequestContract request) 
    {
        var result =  await trailService.UpdateTrailInformation(trId, request);
        if (result == null) return NotFound($"Trail with ID {trId} could not be found or updated.");
        return Ok(result);
    }

  
    
}
