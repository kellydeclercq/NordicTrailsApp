using Azure.Identity;
using Microsoft.EntityFrameworkCore;
using NordicTrails.IdentityServer;
using NordicTrails.IdentityServer.Data;
using Serilog;

Log.Logger = new LoggerConfiguration()
    .WriteTo.Console()
    .CreateBootstrapLogger();

Log.Information("Starting up");

try
{
    var builder = WebApplication.CreateBuilder(args);
    
    // Koppel Key Vault als we in de productie draaien
    if (builder.Environment.IsProduction())
    {
        builder.Configuration.AddAzureKeyVault(
            new Uri("https://nordictrailskeys.vault.azure.net/"), //TODO
            new DefaultAzureCredential()
        );
    }
    

    builder.Host.UseSerilog((ctx, lc) => lc
        .WriteTo.Console(outputTemplate: "[{Timestamp:HH:mm:ss} {Level}] {SourceContext}{NewLine}{Message:lj}{NewLine}{Exception}{NewLine}")
        .Enrich.FromLogContext()
        .ReadFrom.Configuration(ctx.Configuration));

    var app = builder
        .ConfigureServices()
        .ConfigurePipeline();
    
    //dit zorgt ervoor als je wijzigingen aan je databse hebt gebracht en je op andere databse terecht zou komen
    //dat de migration toch nog eens wordt uitgevoerd
    //wordt enkel uitgevoerd als migrations in code verschillen van database 
    using (var scope = app.Services.CreateScope())
    {
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        context.Database.Migrate();
        Log.Information("Database migrations applied successfully.");
    }

    app.Run();
}
catch (Exception ex) when (ex is not HostAbortedException)
{
    Log.Fatal(ex, "Unhandled exception");
}
finally
{
    Log.Information("Shut down complete");
    Log.CloseAndFlush();
}