using Microsoft.EntityFrameworkCore;
using NordicTrails.Catalog.Persistence.Entities;

namespace NordicTrails.Catalog.Persistence;

public class TrailDbContext : DbContext
{
    public TrailDbContext(DbContextOptions<TrailDbContext> options) : base(options)
    {
    }
    
    public DbSet<TrailEntity> Trails { get; set; }
    public DbSet<CampingSpotEntity> CampingSpots { get; set; }
    public DbSet<UserProfileEntity> UserProfiles { get; set; }
    
   
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasDefaultSchema("nordictrails_Trails"); 
        
        // User verwijderd? Trail dan anoniem (SetNull)
        modelBuilder.Entity<TrailEntity>()
            .HasOne(t => t.CreatedByUser)
            .WithMany(u => u.CreatedTrails)
            .HasForeignKey(t => t.CreatedByUserId)
            .OnDelete(DeleteBehavior.SetNull);

        // USer wordt verwijderd weer SetNull
        modelBuilder.Entity<CampingSpotEntity>()
            .HasOne(c => c.CreatedByUser)
            .WithMany(u => u.CreatedCampingSpots)
            .HasForeignKey(c => c.CreatedByUserId)
            .OnDelete(DeleteBehavior.SetNull);
        //Dit zorgt ervoor dat trails en campingspots die toegevoegd zijn door verwijderde users verdwijnen
        
    }
    
}