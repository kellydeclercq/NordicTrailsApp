using System.Globalization;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Services;
using NordicTrails.Catalog.Persistence.Persistence;
using System.Text.Json.Serialization;
using Azure.Identity;
using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Api;
using NordicTrails.Catalog.Persistence;
using NordicTrails.Catalog.Persistence.Options;
using Stripe;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Localization;
using Microsoft.OpenApi;
using NordicTrails.Catalog.Infrastructure.ExternalApis;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Key Vault als we in de productie draaien
if (builder.Environment.IsProduction())
{
    builder.Configuration.AddAzureKeyVault(
        new Uri("https://nordictrailskeys.vault.azure.net/"), 
        new DefaultAzureCredential()
    );
}


StripeConfiguration.ApiKey = builder.Configuration["Stripe:SecretKey"];

//documentatie
builder.Services.AddOpenApi(options =>
{
    options.AddDocumentTransformer((document, _, _) =>
    {
        
        document.Info.Contact = new OpenApiContact
        {
            Name = "Kelly support",
            Email = "KellySupport@IfIHaveTime.com"
        };

        document.Info.Description =
            "Scalar documentation for catalog api of the nordic trails app. This api gets the main information of the app business logic.";
        return Task.CompletedTask;
    });
});

builder.Services.AddHttpClient(); 
builder.Services.AddHttpClient<IExternalApiService, ExternalApiService>();


builder.Services.AddControllers() //nodig voor controllers, services die controller nodig heeft worden ingeladen
    .AddJsonOptions(options =>
        {
            options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });


builder.Services.AddDbContext<TrailDbContext>(options =>
{
    var connectionSql = builder.Configuration.GetSection("SqlConfiguration:ConnectionString").Value;
    if (connectionSql == null) return;
    string connectionSQL = connectionSql;
    options.UseSqlServer(connectionSQL, dbContextOptionsBuilder => 
        dbContextOptionsBuilder.MigrationsHistoryTable("__EFMigrationsHistory", "nordictrails_Trails"));
});

builder.Services.Configure<CommunityApiOptions>(
    builder.Configuration.GetSection("CommunityApiOptions")
);

builder.Services.Configure<BlobOptions>(
    builder.Configuration.GetSection("BlobConfiguration")); 


var allowedOrigins = builder.Configuration.GetSection("FrontendOptions:AllowedOrigins").Get<string[]>() ?? Array.Empty<string>();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins(allowedOrigins) 
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});


// slot op de Catalog API (voor de React frontend)
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options => 
    {
        options.Authority = builder.Configuration["IdentityOptions:Authority"]; 
        options.TokenValidationParameters.ValidateAudience = false; 
        options.TokenValidationParameters.RoleClaimType = "role";
    });

// regels voor de Catalog API
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("CatalogReadPolicy", policy =>
    {
        policy.RequireAuthenticatedUser();
        policy.RequireClaim("scope", "catalog.api.read"); 
    })
    .AddPolicy("CatalogWritePolicy", policy =>
    {
        policy.RequireAuthenticatedUser();
        policy.RequireClaim("scope", "catalog.api.write"); 
    });

builder.Services.AddScoped<ITrailService, TrailService>();
builder.Services.AddScoped<IBlobTrailRepository, BlobBlobTrailRepository>();
builder.Services.AddScoped<ISqlTrailRepository, SqlTrailRepository>();
builder.Services.AddScoped<IExportService, ExportService>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IUserRepository, UserRepository>();

QuestPDF.Settings.License = QuestPDF.Infrastructure.LicenseType.Community;

var app = builder.Build();

//documentatie
app.MapOpenApi();
app.MapScalarApiReference();

//development vs deployment
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage(); 
}
else
{
    app.UseExceptionHandler("/error");
}

//middleware zodat notatie van coordinates correct binnekomt
var cultureInfo = new CultureInfo("en-US");
app.UseRequestLocalization(new RequestLocalizationOptions
{
    DefaultRequestCulture = new RequestCulture(cultureInfo),
    SupportedCultures = new[] { cultureInfo },
    SupportedUICultures = new[] { cultureInfo }
});

//Staat toe dat de request body meerdere keren veilig gelezen kan worden (
//voor Stripe Webhook: gaf soms errors
app.Use(async (context, next) =>
{
    context.Request.EnableBuffering(); 
    //kopieert inkomende request in tijdelijke buffer,
    //zo kan de door meerdere onderdelen van app ingelezen worden
    //als stripe webhook naar hier stuurt moet die checken of het echt van stripe komt via signature
    // stripe heeft de body nodig maar zonder enablebuffering is dit een lege stream want hij is al ingelezen
    await next();
});

app.UseRouting();
app.UseCors("AllowFrontend"); 

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers(); //geen routing, maar deze mapt alle routes in controller klassen



app.Run();
