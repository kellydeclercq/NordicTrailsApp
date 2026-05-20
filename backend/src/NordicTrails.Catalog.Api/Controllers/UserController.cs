using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Api.Controllers;


[ApiController]
[Route("user")]
public class UserController(ITrailService trailService, IUserService userService, IConfiguration configuration) : ControllerBase
{

    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPost("saved-trails")]
    public async Task<IActionResult> SaveTrailAsUser([FromBody] SaveTrailRequest request)
    {
        var currentUserId = User.FindFirst("sub")?.Value 
                            ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrWhiteSpace(currentUserId)) return Unauthorized("User not found.");
        
        var result = await trailService.SaveTrailAsUserAsync(currentUserId, request.TrailId);
        if (!result) return NotFound($"Trail with ID {request.TrailId} could not be saved.");
        return NoContent();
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
        catch 
        {
            return StatusCode(500, "An unexpected error occurred while retrieving the saved trails.");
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
        var currentUserId = User.FindFirst("sub")?.Value 
                            ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrWhiteSpace(currentUserId)) return Unauthorized("User not found.");
        
        if (userId != currentUserId)
        {
            return Forbid("No access to other persons account!");
        }

        var userProfile = await userService.GetUserByIdAsync(userId);

        if (userProfile == null)
        {
           //fallback in case IS fails and it doesnt add a user (normally not possible!!)
            userProfile = new UserProfile
            {
                UserId = userId,
                IsPayingMember = false,
             
            };

            await userService.CreateUserAsync(userProfile);
        }
        userProfile.UserId = userId;
        userProfile.IsAdmin =   User.HasClaim(ClaimTypes.Role, "admin"); 
        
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
        try
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userId == null) return Unauthorized();
        
            var user = await userService.GetUserByIdAsync(userId);
            if (user == null) return NotFound("User not found.");
        
            await userService.UpdateUserInfoAsync(requestContract, userId);
    
            return Ok(new { message = "Profile update succes!" });
        }
        catch (Exception e)
        {
           return StatusCode(500, e.Message);
        }
       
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
            if (trails == null || trails.Count < 0) return Ok(new List<Trail>());
            return Ok(trails);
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
            
            //als lijst null is is dat wss omdat de gebruiker niet bestaat
            if (cp == null) 
                return NotFound($"User with ID {userId} could not be found.");
            return Ok(cp);
        }
        catch 
        {
            return StatusCode(500, "An unexpected error occurred while retrieving the camping spots.");
        }

    }
}