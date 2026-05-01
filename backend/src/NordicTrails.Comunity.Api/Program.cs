using Microsoft.AspNetCore.Authentication.JwtBearer;
using NordicTrails.Comunity.Domain;
using NordicTrails.Comunity.Domain.Interfaces;
using NordicTrails.Comunity.Persistence;
using NordicTrails.Comunity.Persistence.options;


var builder = WebApplication.CreateBuilder(args);


builder.Services.AddControllers();

builder.Services.Configure<CosmosDbOptions>(
    builder.Configuration.GetSection(nameof(CosmosDbOptions)) //TODO checken of het werkt met nameof
);
builder.Services.AddScoped<IReviewService, ReviewService>();
builder.Services.AddScoped<IReviewRepository, CosmosReviewRepository>();

//beveiliging
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options => 
    {
        //TODO uithalen en in keyvault
        options.Authority = "https://localhost:5001"; 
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

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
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
//app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();


