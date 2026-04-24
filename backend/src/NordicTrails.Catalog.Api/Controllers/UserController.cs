using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;


[ApiController]
[Route("user")]
public class UserController(ITrailService trailService): ControllerBase
{
    [HttpPost("saved-trails")]
    public async Task<IActionResult> SaveTrailAsUser([FromBody] SaveTrailRequest request)
    {
        var result = await trailService.SaveTrailAsUserAsync(request.UserId, request.TrailId);
        if (!result) return NotFound($"Trail with ID {request.TrailId} could not be saved.");
        return Ok();
    }
    
    //TODO get FULL USER for auth context (first fix identity server)

    [HttpGet("{userId}/saved-trails")]
    public async Task<IActionResult> GetUserProfile([FromRoute] string userId)
    {
        var trails = await trailService.GetSavedTrailsAsync(userId);
        if (trails == null || trails.Count < 0) return NotFound($"List of trails could not be found.");
        return Ok(trails);
    }
    
    [HttpDelete("{userId}/saved-trails/{trailId}")]
    public async Task<IActionResult> RemoveSavedTrail([FromRoute] string userId,[FromRoute] int trailId)
    {
        bool succeeded = await trailService.DeleteSavedTrailFromUserAsync(trailId, userId);
        if (!succeeded) return NotFound($"Trail with ID {trailId} could not be removed.");
        return Ok();
    }
    
}