using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Api.Controllers;


[ApiController]
[Route("user")]
public class UserController(ITrailService trailService, IUserService userService) : ControllerBase
{

    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPost("saved-trails")]
    public async Task<IActionResult> SaveTrailAsUser([FromBody] SaveTrailRequest request)
    {
        var result = await trailService.SaveTrailAsUserAsync(request.UserId, request.TrailId);
        if (!result) return NotFound($"Trail with ID {request.TrailId} could not be saved.");
        return Ok();
    }


    [Authorize(Policy = "CatalogReadPolicy")]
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

    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpDelete("{userId}/saved-trails/{trailId}")]
    public async Task<IActionResult> RemoveSavedTrail([FromRoute] string userId, [FromRoute] int trailId)
    {
        bool succeeded = await trailService.DeleteSavedTrailFromUserAsync(trailId, userId);
        if (!succeeded) return NotFound($"Trail with ID {trailId} could not be removed.");
        return Ok();
    }


    
    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{userId}/profile")]
    public async Task<IActionResult> GetUserProfile(string userId)
    {
        var loggedInUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        
        //in case dat het in de sub zit
        if (string.IsNullOrEmpty(loggedInUserId))
        {
            loggedInUserId = User.FindFirst("sub")?.Value;
        }

        if (userId != loggedInUserId)
        {
            return Forbid("No access to other persons account!");
        }

        var userProfile = await userService.GetUserByIdAsync(userId);

        if (userProfile == null)
        {
            // eerst de Microsoft string, als die leeg is, check de ruwe OIDC string
            var email = User.FindFirst(ClaimTypes.Email)?.Value
                        ?? User.FindFirst("email")?.Value
                        ?? "geen-email@gevonden.com";

            var name = User.FindFirst(ClaimTypes.Name)?.Value
                       ?? User.FindFirst("name")?.Value
                       ?? $"Traveller_{Guid.NewGuid().ToString().Substring(0, 8)}";

            userProfile = new UserProfile
            {
                Id = userId,
                DisplayName = name,
                Email = email,
                IsPayingMember = false,
            };

            await userService.CreateUserAsync(userProfile);
        }
        return Ok(userProfile);
    }
    
}