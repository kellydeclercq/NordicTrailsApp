using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Comunity.Contracts;
using NordicTrails.Comunity.Domain.Interfaces;

namespace NordicTrails.Comunity.Api.Controller;

[ApiController]
[Route("reviews")]
public class ReviewController(IReviewService service): ControllerBase
{
    [Authorize(Policy = "CommunityWritePolicy")]
    [HttpPost("trails/{trailId}")]
    public async Task<IActionResult> CreateTrailReview([FromBody] ReviewRequestContract review,  int trailId)
    {
        var result = await service.AddTrailReviewAsync(review, trailId);
        if (result is not null) return Ok(result);
        return BadRequest("Failed to add review.");     
    }

    [Authorize(Policy = "CommunityReadPolicy")]
    [HttpGet("trails/{trailId}")]
    public async Task<IActionResult> GetAllTrailReviewsByTrailIdAsync(int trailId)
    {
        var result =  await service.GetAllTrailReviewsByTrailIdAsync(trailId);
        if (result is null) return BadRequest("Failed to get reviews.");
        return Ok(result); // ook ok als het een lege lijst is 
    }
    
}