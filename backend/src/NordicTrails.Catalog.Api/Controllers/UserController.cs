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
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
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
        try
        {
            var trails = await userService.GetCreatedTrailsFromUser(userId);
            if (trails == null || trails.Count < 0) return Ok(new List<Trail>());
            return Ok(trails);
        }
        catch (Exception e)
        {
            return NotFound();
        }
    }
    
    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{userId}/created-campingspots")]
    public async Task<IActionResult> GetCreatedCampingspotsFromUser([FromRoute] string userId)
    {
        try
        {
            var cp = await userService.GetCreatedCampingspotsFromUser(userId);
            if (cp == null || cp.Count < 0) return BadRequest();
            return Ok(cp);
        }
        catch (Exception e)
        {
            return StatusCode(500, e.Message);
            //TODO
        }

    }
}