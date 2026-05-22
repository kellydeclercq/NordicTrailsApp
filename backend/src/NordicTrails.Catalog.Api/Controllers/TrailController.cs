using System.Security.Claims;
using System.Text.Json;
using Duende.IdentityModel.Client;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Contracts.trails;
using NordicTrails.Catalog.Domain.Errors;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;


namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("trails")]
public class TrailController(ITrailService trailService, IHttpClientFactory clientFactory, IOptions<CommunityApiOptions> communityOptions, IConfiguration configuration) : ControllerBase
{
    [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet]
    public async Task<IActionResult> GetAllTrails(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 8,
        [FromQuery] string? search = null,
        [FromQuery] double? minDistance = null,
        [FromQuery] double? maxDistance = null,
        [FromQuery] string? level = null)
    {
        var trailList = await trailService.GetAllTrailsPaginated(
            page, pageSize, search, minDistance, maxDistance, level);
        if (trailList == null || trailList.Count < 1) return Ok(new List<Trail>());
        return Ok(trailList);
    }
    
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPost]
    public async Task<IActionResult> CreateTrail([FromForm] TrailRequestContract request)
    {
      
        if (request.GpxFile.Length == 0) return BadRequest("A GPX file is required.");
        if (!request.Pictures.Any()) return BadRequest("No Pictures were added.");
        
        var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (currentUserId == null)  return  BadRequest("User not found.");
        
        var result = await trailService.CreateTrailAsync(request, currentUserId);

        return result.Match(
            trail    => CreatedAtAction(nameof(GetTrailById), new { id = trail.TrailId }, trail),
            blob     => StatusCode(500, $"Saving file failed: {blob.Message}"),
            database => StatusCode(500, $"Database error: {database.Message}")
        );
    }

   [Authorize(Policy = "CatalogReadPolicy")]
    [HttpGet("{id}")]
    public async Task<IActionResult> GetTrailById(int id) 
    {
        //TRAIL + WEATHER
        var trail = await trailService.GetTrailByIdAsync(id);
        if (trail == null) return NotFound("Trail not found.");
        
        // factory om een client te maken voor de HTTP call
        var httpClient = clientFactory.CreateClient();
        
        var baseUrl = communityOptions.Value.BaseUrl;
        var url = $"{baseUrl}/reviews/trails/{id}";

        var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
        List<ReviewDto>? reviews = new();

        //REVIEWS
        try 
        {
            // Haal Identity Server Discovery Document op
            var isUrl = configuration["IdentityOptions:Authority"];
            var disco = await httpClient.GetDiscoveryDocumentAsync(isUrl);
            if (disco.IsError) throw new Exception(disco.Error);
            
            var tokenResponse = await httpClient.RequestClientCredentialsTokenAsync(new ClientCredentialsTokenRequest 
            {
                Address = disco.TokenEndpoint,
                ClientId = "catalog-api-client",
                ClientSecret = configuration["IdentitySettings:CatalogApiSecret"], 
                Scope = "community.api.read"
            });
            if (tokenResponse.IsError) throw new Exception(tokenResponse.Error);
            
            httpClient.SetBearerToken(tokenResponse.AccessToken);

            reviews = await httpClient.GetFromJsonAsync<List<ReviewDto>>(url, options) ?? new();
            //cleanup
            httpClient.SetBearerToken(string.Empty);
        }
        catch (Exception ex)
        {
            // Logging is hier handig om te zien of het auth was of dat de API plat ligt
            Console.WriteLine($"Fout bij ophalen reviews: {ex.Message}");
            reviews = []; 
            // Een lege lijst (zoals je al deed) is een prima UX. De Trail laadt in, maar toont gewoon geen reviews.
        }
        
        trail.Reviews = reviews;
        return Ok(trail);
    }
    

    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpDelete("{trailId}")]
    public async Task<IActionResult> DeleteTrail(int trailId)
    {
        var trail = await trailService.GetTrailByIdAsync(trailId);
        if (trail == null) return NotFound($"Trail with ID {trailId} could not be found.");
        var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        bool isOwner = trail.CreatedByUserId == currentUserId;
        bool isAdmin = User.HasClaim(ClaimTypes.Role, "admin"); 
        
        if (!isOwner && !isAdmin)
        {
            return Forbid(); 
        }
        
        var result = await trailService.DeleteTrail(trailId);
        return result.Match<IActionResult>( //hier meegeven omdat nocontent dus een helper functie is en compiler anders verward geraakt wat er moet geretourneerd worden.
            success => NoContent(), 
            dbFailed => StatusCode(500, dbFailed.Message), 
            blobFailed => StatusCode(500, blobFailed.Message),
            notFound => NotFound(notFound.Message)
        );
    }

    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPatch]
    public async Task<IActionResult> UpdateTrail([FromBody] UpdateTrailRequestContract request) 
    {
        var trail = await trailService.GetTrailByIdAsync(request.TrailId);
        if (trail == null) return NotFound($"Trail with ID {request.TrailId} could not be found.");
        var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        bool isOwner = trail.CreatedByUserId == currentUserId;
        bool isAdmin = User.HasClaim(ClaimTypes.Role, "admin"); 
        
        if (!isOwner && !isAdmin)
        {
            return Forbid(); 
        }
        
        var result =  await trailService.UpdateTrailInformation(request);
        
        return result.Match(
            trailResponse =>  Ok(trailResponse),
            notFound => NotFound(notFound.Message), 
            nothingChanged => StatusCode(500, nothingChanged.Message)
        );
    }

  
    
}
