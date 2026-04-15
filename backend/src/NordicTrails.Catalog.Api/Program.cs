using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Interfaces_pers;
using NordicTrails.Catalog.Domain.Services;
using NordicTrails.Catalog.Persistence.Persistence;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Persistence;
using NordicTrails.Catalog.Persistence.Options;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers()
    .AddJsonOptions(options =>
        {
            options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });

builder.Services.AddDbContext<TrailDbContext>(options =>
{
    string connectionSQL = builder.Configuration.GetSection("SqlConfiguration:ConnectionString").Value;
    options.UseSqlServer(connectionSQL, builder => 
        builder.MigrationsHistoryTable("__EFMigrationsHistory", "nordictrails_Trails"));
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

builder.Services.AddScoped<ITrailService, TrailService>();
builder.Services.AddScoped<IBlobTrailRepository, BlobBlobTrailRepository>();
builder.Services.AddScoped<ISqlTrailRepository, SqlTrailRepository>();

builder.Services.Configure<BlobOptions>(
    builder.Configuration.GetSection("BlobConfiguration")); 

var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage(); 
}
else
{
    app.UseExceptionHandler("/error");
}
//TODO http nog uitwerken!!!

app.UseRouting();
app.UseCors("AllowFrontend");
//app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();



app.Run();
