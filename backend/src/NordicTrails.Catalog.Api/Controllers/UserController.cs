using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts.campingspots;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Contracts.user;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Api.Controllers;


[ApiController]
[Route("user")]
public class UserController(IUserService userService, IConfiguration configuration) : ControllerBase
{

    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPost("saved-trails")]
    public async Task<IActionResult> SaveTrailAsUser([FromBody] SaveTrailRequest request)
    {
        var currentUserId = User.FindFirst("sub")?.Value 
                            ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrWhiteSpace(currentUserId)) return Unauthorized("User not found.");
        
        var result = await userService.SaveTrailAsUserAsync(currentUserId, request.TrailId);
        return result.Match<IActionResult>(
            _ => NoContent(),
            userNotFound => NotFound(userNotFound.Message), 
            trailNotFound => NotFound(trailNotFound.Message),
            _ => StatusCode(500, "Could not save trail. Please try again later."));
    }


    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{userId}/saved-trails")]
    public async Task<IActionResult> GetUserSavedTrails([FromRoute] string userId)
    {
        try
        {
            var trails = await userService.GetSavedTrailsAsync(userId);
            if (trails == null || trails.Count < 0) return Ok(new List<Trail>());
            return Ok(trails);
        }
        catch 
        {
            return StatusCode(500, "An unexpected error occurred while retrieving the saved trails.");
        }

    }

    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpDelete("{userId}/saved-trails/{trailId}")]
    public async Task<IActionResult> RemoveSavedTrail([FromRoute] string userId, [FromRoute] int trailId)
    {
        var result = await userService.DeleteSavedTrailFromUserAsync(trailId, userId);
        return result.Match<IActionResult>(
            _      => NoContent(),
            userNotFound => NotFound(userNotFound.Message),
            _     => StatusCode(500, "Could not remove trail. Please try again later.")
        );
    }
    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpDelete("{userId}/saved-trails/batch")]
    public async Task<IActionResult> RemoveSavedTrailsBatch([FromRoute] string userId, [FromBody] BatchSaveTrailsDeleteRequest batch)
    {
        var result = await userService.DeleteAllSavedTrailsAsync(batch.TrailIds, userId);
        return result.Match<IActionResult>(
            _      => NoContent(),
            userNotFound => NotFound(userNotFound.Message),
            _     => StatusCode(500, "Could not remove trail. Please try again later.")
        );
    }



    
    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{userId}/profile")]
    public async Task<IActionResult> GetUserProfile(string userId)
    {
        var currentUserId = User.FindFirst("sub")?.Value 
                            ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrWhiteSpace(currentUserId)) return Unauthorized("User not found.");
        
        if (userId != currentUserId)
        {
            return Forbid("No access to other persons account!");
        }

        var userProfile = (await userService.GetUserByIdAsync(userId));

        if (userProfile == null) return NotFound("User not found."); //normaal komen we hier nooit in aangezien IS abort als er iets misloopt
       
        userProfile.UserId = userId;
        userProfile.IsAdmin = User.HasClaim(ClaimTypes.Role, "admin"); 
        
        return Ok(userProfile);
    }
    
    //wordt aangeroepen vanuit identity server!
    [HttpPost]
    public async Task<IActionResult> CreateUser([FromBody] UserCreateRequestContract request ) 
    {
        var secret = Request.Headers["X-Internal-Secret"].FirstOrDefault();
        var expectedSecret = configuration["SecuritySettings:UserSyncSecret"];
        if (string.IsNullOrEmpty(secret) || secret != expectedSecret)
            return Unauthorized();
        
        var userProfile = new UserProfile
        {
            UserId = request.IdentityId,
            IsPayingMember = false,
        };
        var user = await userService.CreateUserAsync(userProfile);
        if (user == null) return BadRequest("Could not create user in database.");
        return CreatedAtAction(nameof(GetUserProfile), new { userId = user.UserId }, userProfile);
    }
    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPatch("profile")] 
    public async Task<IActionResult> UpdateUserInfo([FromBody] UpdateProfileRequestContract requestContract)
    {
       
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userId == null) return Unauthorized();
        
            var user = await userService.GetUserByIdAsync(userId);
            if (user == null) return NotFound("User not found.");
        
            var result = await userService.UpdateUserInfoAsync(requestContract, userId);
            if (!result) return StatusCode(500, "Profile could not be updated. Please try again later.");
    
            return Ok(new { message = "Profile update succes!" });
            
    }

    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{userId}/created-trails")]
    public async Task<IActionResult> GetCreatedTrailsFromUser([FromRoute] string userId)
    {
        var currentUserId = User.FindFirst("sub")?.Value 
                            ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(currentUserId)) return Unauthorized("User not found.");
        if (userId != currentUserId) return Forbid("You are not authorized to access this resource.");

        try
        {
            var trails = await userService.GetCreatedTrailsFromUser(userId);
            return trails.Count == 0 ? Ok(new List<TrailResponseContract>()) : Ok(trails);
        }
        catch 
        {
            return StatusCode(500, "An unexpected error occurred while retrieving the trails.");
        }
    }
    
    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{userId}/created-campingspots")]
    public async Task<IActionResult> GetCreatedCampingspotsFromUser([FromRoute] string userId)
    {
        var currentUserId = User.FindFirst("sub")?.Value 
                            ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(currentUserId)) return Unauthorized("User not found.");
        if (userId != currentUserId) return Forbid("You are not authorized to access this resource.");
       
        try
        {
            var cp = await userService.GetCreatedCampingspotsFromUser(userId);
            return cp.Count == 0 ? Ok(new List<CampingSpotResponseContract>()) : Ok(cp);
        }
        catch 
        {
            return StatusCode(500, "An unexpected error occurred while retrieving the camping spots.");
        }

    }
}