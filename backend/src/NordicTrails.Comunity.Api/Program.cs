using Azure.Identity;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using NordicTrails.Comunity.Domain;
using NordicTrails.Comunity.Domain.Interfaces;
using NordicTrails.Comunity.Persistence;
using NordicTrails.Comunity.Persistence.options;
using Scalar.AspNetCore;


var builder = WebApplication.CreateBuilder(args);

//docu
builder.Services.AddOpenApi();

if (builder.Environment.IsProduction())
{
    builder.Configuration.AddAzureKeyVault(
        new Uri("https://nordictrailskeys.vault.azure.net/"), 
        new DefaultAzureCredential()
    );
}

builder.Services.AddControllers();

builder.Services.Configure<CosmosDbOptions>(
    builder.Configuration.GetSection(nameof(CosmosDbOptions)) 
);
builder.Services.AddScoped<IReviewService, ReviewService>();
builder.Services.AddScoped<IReviewRepository, CosmosReviewRepository>();

//beveiliging
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options => 
    {
        options.Authority = builder.Configuration["IdentityOptions:Authority"]; 
        options.TokenValidationParameters.ValidateAudience = false; 
    });
//check
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("CommunityReadPolicy", policy =>
    {
        policy.RequireAuthenticatedUser(); //geldig token
        policy.RequireClaim("scope", "community.api.read"); 
    })
    .AddPolicy("CommunityWritePolicy", policy => 
    {
        policy.RequireAuthenticatedUser();
        policy.RequireClaim("scope", "community.api.write");
    });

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



var app = builder.Build();


if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage(); 
}
else
{
    app.UseExceptionHandler("/error");
}

app.UseRouting();
app.UseCors("AllowFrontend");

//docu
app.MapOpenApi();
app.MapScalarApiReference();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();


