using NordicTrails.Catalog.Contracts;
using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Model;
using NordicTrails.Catalog.Domain.Services;
using NordicTrails.Catalog.Persistence.Persistence;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Persistence;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection"); //TODO wuk?

builder.Services.AddControllers()
    .AddJsonOptions(options =>
        {
            options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });

builder.Services.AddDbContext<TrailDbContext>(options =>
{
    //TODO in appsettings
    string connectionSQL =
        "Server=tcp:nordictrails-server.database.windows.net,1433;Initial Catalog=nordictrails_shareddb;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;Authentication=\"Active Directory Default\";";
    options.UseSqlServer(connectionSQL, builder => 
        builder.MigrationsHistoryTable("__EFMigrationsHistory", "nordictrails_Trails"));
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173") 
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});

builder.Services.AddScoped<ITrailService, TrailService>();
builder.Services.AddScoped<IBlobTrailRepository, BlobBlobTrailRepository>();
builder.Services.AddScoped<ISqlTrailRepository, SqlTrailRepository>();

builder.Services.Configure<BlobOptions>(
    builder.Configuration.GetSection("BlobConfiguration")); //TODO nog uitwerken in config!

var app = builder.Build();

//TODO http nog uitwerken!!!
app.UseCors("AllowFrontend");
//app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
