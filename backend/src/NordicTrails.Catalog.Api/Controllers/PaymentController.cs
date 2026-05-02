using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using NordicTrails.Catalog.Domain.Interfaces;
using Stripe;
using Stripe.Checkout;

namespace NordicTrails.Catalog.Api.Controllers;

[ApiController]
[Route("[controller]")]
public class PaymentController(IUserService userService) : ControllerBase
{
    //TODO authorization toepassen!
    
    //TODO tijdelijk hier later naar contracts
    public class CreateSessionRequest
    {
        [Required] public string ReturnUrl { get; set; }
    }

    // 2. Aangepast: we verwachten nu alleen de userId in de route, en de URL's in de body
    [HttpPost("{userId}/create-session")]
    public async Task<IActionResult> CreateStripeSessionAsync(string userId, [FromBody] CreateSessionRequest request)
    {
        long priceInCents = 250;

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

            // 🚀 GEBRUIK DE URL VANUIT DE FRONTEND (en plak de param erachter)
            SuccessUrl = request.ReturnUrl + "?payment=success",
            CancelUrl = request.ReturnUrl + "?payment=cancelled",
        };

        var service = new SessionService();
        Session session = await service.CreateAsync(options);

        return Ok(new { url = session.Url });
    }


    private const string endpointSecret = "whsec_1961ec53bfd6a521a8673bb937c803da5c56dd196e8ea1cef67baaac6aa378bc";
    //TODO dit is tijdelijke zolang ik local host ben. Eens ik deploy zal dit niet meer werken.
    //dan heb ik vaste endpointSecret die ik dan best in secrets steek
    //TODO later dus in stripe mijn effectieve backend adres toevoegen als endpoint
    //Dit doe ik via https://dashboard.stripe.com/acct_1TNbkxEDNfl3yvga/test/workbench/webhooks

    [HttpPost("webhook")]
    public async Task<IActionResult> StripeWebhook()
    {
        // Lees de body van het verzoek van stripe 
        var json = await new StreamReader(HttpContext.Request.Body).ReadToEndAsync();

        try
        {
            // verificatie dat het stripe is
            var signatureHeader = Request.Headers["Stripe-Signature"];
            var stripeEvent = EventUtility.ConstructEvent(json, signatureHeader, endpointSecret);
            

            // controleer wat voor soort event het is
            if (stripeEvent.Type == "checkout.session.completed")
            {
                // succes
                var session = stripeEvent.Data.Object as Session;
                // userId op die na create-session in metadata zit
                var userId = session.Metadata["UserId"];

                //TODO: ZET DE STATUS VAN DE GEBRUIKER OM IN JE DATABASE
                //await userService.UpgradeToPremiumAsync(userId);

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