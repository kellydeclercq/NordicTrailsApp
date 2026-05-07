using System.ComponentModel.DataAnnotations;
using Duende.IdentityServer.Services;
using Duende.IdentityServer.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.Extensions.Configuration.UserSecrets;
using NordicTrails.IdentityServer.Models;

namespace NordicTrails.IdentityServer.Pages.Account.Register;

[SecurityHeaders]
[AllowAnonymous]
public class IndexModel : PageModel
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly SignInManager<ApplicationUser> _signInManager;
    private readonly IIdentityServerInteractionService _interaction;
    private readonly IHttpClientFactory _clientFactory;
    private readonly IConfiguration _configuration;

    public IndexModel(
        UserManager<ApplicationUser> userManager,
        SignInManager<ApplicationUser> signInManager,
        IIdentityServerInteractionService interaction,
        IHttpClientFactory clientFactory,
        IConfiguration configuration)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _interaction = interaction;
        _clientFactory = clientFactory;
        _configuration = configuration;
    }

    [BindProperty]
    public RegisterInputModel Input { get; set; } = new();

    public async Task<IActionResult> OnGet(string? returnUrl)
    {
        Input = new RegisterInputModel
        {
            ReturnUrl = returnUrl
        };
        
        return Page();
    }

 
    
    public async Task<IActionResult> OnPostAsync()
    {
        // Check if the user clicked the "Cancel" button
        if (Input.Button == "cancel")
        {
            var context = await _interaction.GetAuthorizationContextAsync(Input.ReturnUrl);
            if (context != null)
            {
                await _interaction.DenyAuthorizationAsync(context, AuthorizationError.AccessDenied);
                return Redirect(Input.ReturnUrl ?? "~/");
            }
            return Redirect("~/");
        }

        if (ModelState.IsValid)
        {
            var user = new ApplicationUser 
            { 
                UserName = Input.Email, //username is mandatory in duende 
                Email = Input.Email,
            };

            var result = await _userManager.CreateAsync(user, Input.Password);
            
            
       
            
            if (result.Succeeded)
            {
                var httpClient = _clientFactory.CreateClient();
                var baseUrl = _configuration["CatalogApiOptions:BaseUrl"]; 
                var internalSecret = _configuration["CatalogApiOptions:InternalSecret"];
    
                bool catalogSuccess;
                try
                {
                    // Geen token nodig — interne call van Identity Server naar Catalog
                    // gedeelde secret header toe als beveiliging via de configuratie variabele
                    httpClient.DefaultRequestHeaders.Add("X-Internal-Secret", internalSecret);
        
                    var response = await httpClient.PostAsJsonAsync(
                        $"{baseUrl}/user",
                        new { IdentityId = user.Id}
                    );
        
                    catalogSuccess = response.IsSuccessStatusCode;
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Catalog registration failed: {ex.Message}");
                    catalogSuccess = false;
                }
    
                if (!catalogSuccess)
                {
                    await _userManager.DeleteAsync(user); // rollback
                    ModelState.AddModelError(string.Empty, "Registration failed. Try again later.");
                    return Page();
                }
          
                await _signInManager.SignInAsync(user, isPersistent: false);
                
                // Redirect back to the React app
                if (Url.IsLocalUrl(Input.ReturnUrl))
                {
                    return Redirect(Input.ReturnUrl);
                }
                else if (string.IsNullOrEmpty(Input.ReturnUrl))
                {
                    return Redirect("~/");
                }
                else
                {
                    return Redirect(Input.ReturnUrl);
                }
            }

            // If creation failed, add the errors to the model state to display in the UI
            foreach (var error in result.Errors)
            {
                ModelState.AddModelError(string.Empty, error.Description);
            }
        }

        // Something went wrong, show form with errors
        return Page();
    }
}

public class RegisterInputModel
{
    [Required]
    [EmailAddress]
    public string? Email { get; set; }

    [Required]
    [DataType(DataType.Password)]
    public string? Password { get; set; }

    [Required]
    [DataType(DataType.Password)]
    [Compare("Password", ErrorMessage = "The password and confirmation password do not match.")]
    public string? ConfirmPassword { get; set; }

    public string? ReturnUrl { get; set; }
    
    public string? Button { get; set; }
}