using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Api.Controllers;


[ApiController]
[Route("user")]
public class UserController(ITrailService trailService, IUserService userService): ControllerBase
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
    public async Task<IActionResult> GetUserSavedTrails([FromRoute] string userId)
    {
        try
        {
            var trails = await trailService.GetSavedTrailsAsync(userId);
            if (trails == null || trails.Count < 0) return Ok(new List<Trail>());
            return Ok(trails);
        }
        catch (Exception e)
        {
            return NotFound();
        }
      
    }
    
    [HttpDelete("{userId}/saved-trails/{trailId}")]
    public async Task<IActionResult> RemoveSavedTrail([FromRoute] string userId,[FromRoute] int trailId)
    {
        bool succeeded = await trailService.DeleteSavedTrailFromUserAsync(trailId, userId);
        if (!succeeded) return NotFound($"Trail with ID {trailId} could not be removed.");
        return Ok();
    }

    [HttpGet("{userId}/profile")]
    public async Task<IActionResult> GetUserProfile(string userId)
    {
        // check if the one asking for profile actually isq the owner of the profile
        var loggedInUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
    
        if (userId != loggedInUserId) 
        {
            return Forbid("Je mag andermans profiel niet opvragen!");
        }

        // Zoek user 
        var userProfile = await userService.GetUserByIdAsync(userId);

        //aanmaken als die nog niet bestond met basic rechten
        if (userProfile == null)
        {
            //extra info uit token
            var email = User.FindFirst(ClaimTypes.Email)?.Value ?? "";
            var name = User.FindFirst("name")?.Value ?? $"Traveller_{Guid.NewGuid()}";
            
            userProfile = new UserProfile
            {
                Id = userId, 
                DisplayName = name,
                Email = email,
                IsPayingMember = false,
                IsAdmin = false
            };
            
            await userService.CreateUserAsync(userProfile);
        }
        
        return Ok(userProfile);
    }
    
}