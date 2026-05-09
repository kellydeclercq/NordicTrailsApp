using Duende.IdentityServer;
using Duende.IdentityServer.Models;
using IdentityModel;
using Microsoft.Extensions.Configuration; // Voeg deze toe

namespace NordicTrails.IdentityServer;

public static class Config
{
    public static IEnumerable<IdentityResource> IdentityResources =>
        new IdentityResource[]
        {
            new IdentityResources.OpenId(),
            new IdentityResources.Profile(),
            new IdentityResource(
                name: "roles",
                userClaims: new[] { JwtClaimTypes.Role }
            )
        };

    public static IEnumerable<ApiScope> ApiScopes =>
        new ApiScope[]
        {
            new ApiScope("community.api.read", "Leesrechten Community API"),
            new ApiScope("community.api.write", "Schrijfrechten Community API"),
            new ApiScope("catalog.api.read", "Leesrechten Catalog API", new[] { JwtClaimTypes.Role}),
            new ApiScope("catalog.api.write", "Schrijfrechten Catalog API", new[] { JwtClaimTypes.Role})
        };
    

    public static IEnumerable<Client> GetClients(IConfiguration config)
    {
        var webAppBaseUrl = config["IdentitySettings:WebAppBaseUrl"];
        Console.WriteLine($"--- DEBUG CORS URL: {webAppBaseUrl} ---");

        return new Client[]
        {
            new Client
            {
                ClientId = "catalog-api-client",
                ClientName = "Catalog Backend API",
                AllowedGrantTypes = GrantTypes.ClientCredentials, 
                
                // Lees secret uit config en hash het
                ClientSecrets = { new Secret(config["IdentitySettings:CatalogApiSecret"].Sha256()) },
                AllowedScopes = { "community.api.read" } 
            },

            new Client
            {
                ClientId = "webapp-client",
                ClientName = "Nordic Trails Web App",
                // PKCE
                RequirePkce = true, 
                RequireClientSecret = false, 
                
                AllowedGrantTypes = GrantTypes.Code, 
                AlwaysIncludeUserClaimsInIdToken = true,
                
           
                
                AllowedScopes = {
                    IdentityServerConstants.StandardScopes.OpenId,
                    IdentityServerConstants.StandardScopes.Profile,
                    "roles",
                    "catalog.api.read",
                    "catalog.api.write",
                    "community.api.write"
                },
                
               RedirectUris = { webAppBaseUrl, $"{webAppBaseUrl}/" }, 
               PostLogoutRedirectUris = { $"{webAppBaseUrl}/login", webAppBaseUrl }, 
               AllowedCorsOrigins = { webAppBaseUrl }
            }
        };
    }
}