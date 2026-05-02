using System.ComponentModel.DataAnnotations;
using System.Configuration;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;
using Stripe;
using Stripe.Checkout;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("[controller]")]
public class PaymentController(IUserService userService, IConfiguration configuration) : ControllerBase
{
   
    
    
    //TODO tijdelijk hier later naar contracts
    public class CreateSessionRequest
    {
        [Required] public string ReturnUrl { get; set; }
    }

   
    //TODO meot dit hier?
    [Authorize(Policy = "CatalogWritePolicy")]
    [HttpPost("{userId}/create-session")]
    public async Task<IActionResult> CreateStripeSessionAsync(string userId, [FromBody] CreateSessionRequest request)
    {
        var user = await userService.GetUserByIdAsync(userId);
        if (user == null) return NotFound("User not found.");
        if (user.IsPayingMember)
        {
            return BadRequest("User is already paying member");
        }
        
        var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId != currentUserId)
        {
            return Unauthorized("Not authorized to start session for user.");
        }
        
        
        long priceInCents = 250; //TODO eruit halen of?

        var options = new SessionCreateOptions
        {
            PaymentMethodTypes = new List<string> { "card" },
            LineItems = new List<SessionLineItemOptions>
            {
                new SessionLineItemOptions
                {
                    PriceData = new SessionLineItemPriceDataOptions
                    {
                        UnitAmount = priceInCents,
                        Currency = "eur",
                        ProductData = new SessionLineItemPriceDataProductDataOptions
                        {
                            Name = "Premium Upgrade NordicTrails",
                        },
                    },
                    Quantity = 1,
                },
            },
            Mode = "payment",
            Metadata = new Dictionary<string, string>
            {
                { "UserId", userId }
            },

            // URL frontend + param erachter
            SuccessUrl = request.ReturnUrl + "?payment=success",
            CancelUrl = request.ReturnUrl + "?payment=cancelled",
        };

        var service = new SessionService();
        Session session = await service.CreateAsync(options);

        return Ok(new { url = session.Url });
    }


    
    
    
    
    //TODO later dus in stripe mijn effectieve backend adres toevoegen als endpoint
    //Dit doe ik via https://dashboard.stripe.com/acct_1TNbkxEDNfl3yvga/test/workbench/webhooks
    
    [HttpPost("webhook")]
    public async Task<IActionResult> StripeWebhook()
    {
        //TODO dit is tijdelijke zolang ik local host ben. Eens ik deploy zal dit niet meer werken.
        //dan heb ik vaste endpointSecret die ik dan best in secrets steek
        string endpointSecret = configuration["Stripe:WebhookSecret"];
        
        
        // Lees de body van het verzoek van stripe 
        var json = await new StreamReader(HttpContext.Request.Body).ReadToEndAsync();

        try
        {
            // verificatie dat het stripe is
            var signatureHeader = Request.Headers["Stripe-Signature"];
            //beveuiliging zit hier door handtekening van stripe
            var stripeEvent = EventUtility.ConstructEvent(json, signatureHeader, endpointSecret);

            UserProfile? result = null;
            
            // controleer wat voor soort event het is
            if (stripeEvent.Type == "checkout.session.completed")
            {
                // succes
                var session = stripeEvent.Data.Object as Session;
                // userId op die na create-session in metadata zit
                var userId = session.Metadata["UserId"];

          
                result = await userService.UpgradeToPremiumAsync(userId);
                if (result == null ) return BadRequest("User not found. Membership not changed.");

                Console.WriteLine($"Payment succeeded for User: {userId}");
            }
            
            return Ok();
        }
        catch (StripeException e)
        {
            Console.WriteLine($"Webhook Error: {e.Message}");
            return BadRequest();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Webhook Error (general): {ex.Message}"); 
            return BadRequest();
        }
    }

}