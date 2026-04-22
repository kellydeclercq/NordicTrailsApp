using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Domain.Interfaces;

namespace NordicTrails.Catalog.Api.Controllers;


[ApiController]
[Route("user")]
public class UserController(ITrailService trailService): ControllerBase
{
    [HttpPost("{userId}/saved-trails/{trailID}")]
    public async Task<IActionResult> SaveTrailAsUser(string userId, int trailID)
    {
        var result = await trailService.SaveTrailAsUserAsync(userId, trailID);
        if (!result) return NotFound($"Trail with ID {trailID} could not be saved.");
        return Ok();
    }
    
    //TODO getsavedtrailsByUserId api endpoint!

    [HttpGet("{userId}")]
    public async Task<IActionResult> GetUserProfile(string userId)
    {
        var user = await trailService.GetUserProfile(userId);
        if (user is null) return NotFound($"User with ID {userId} could not be found.");
        return Ok(user);
    }
    
}