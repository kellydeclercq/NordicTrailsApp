using Duende.IdentityServer;
using Duende.IdentityServer.Models;
using IdentityModel;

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
            new ApiScope("catalog.api.read", "Leesrechten Catalog API", new[] { JwtClaimTypes.Role, JwtClaimTypes.Name, JwtClaimTypes.Email }),
            new ApiScope("catalog.api.write", "Schrijfrechten Catalog API", new[] { JwtClaimTypes.Role, JwtClaimTypes.Name, JwtClaimTypes.Email })
            //hier roles toevoegen omdat anders deze niet werden mee verzonden in de token
        };
    
    

    public static IEnumerable<Client> Clients =>
        new Client[]
        {
            // Catalog roept Community aan
            new Client
            {
                ClientId = "catalog-api-client",
                ClientName = "Catalog Backend API",
                // login
                AllowedGrantTypes = GrantTypes.ClientCredentials, 
                //TODO verplaats naar keyvault/keys
                ClientSecrets = { new Secret("CatalogGeheim2026!".Sha256()) },
                AllowedScopes = { "community.api.read" } 
            },

            
            // Web/UI Client
            new Client
            {
                ClientId = "webapp-client",
                ClientName = "Nordic Trails Web App",
                // Code flow is vereist voor interactieve applicaties waar een mens inlogt
                AllowedGrantTypes = GrantTypes.Code, 
                AlwaysIncludeUserClaimsInIdToken = true,
                ClientSecrets = { new Secret("NordicTrailsWebSecret".Sha256()) },
                
                // app mag inloggen, rollen zien, en connectie met beide api's hebben 
                AllowedScopes = {
                    IdentityServerConstants.StandardScopes.OpenId,
                    IdentityServerConstants.StandardScopes.Profile,
                    "roles",
                    "catalog.api.read",
                    "catalog.api.write",
                    "community.api.write"
                },
                
                //TODO eruit halen + beveiligen
               //TODO checken
               RedirectUris = { "http://localhost:5173", "http://localhost:5173/" }, 
               PostLogoutRedirectUris = { "http://localhost:5173/login", "http://localhost:5173" }, 
               AllowedCorsOrigins = { "http://localhost:5173" }
            }
        };
}
