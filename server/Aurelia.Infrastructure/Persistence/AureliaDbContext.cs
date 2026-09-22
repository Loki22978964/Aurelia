using Aurelia.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System.Reflection;
namespace Aurelia.Infrastructure.Persistence;

public class AureliaDbContext : DbContext
{
    public AureliaDbContext(DbContextOptions<AureliaDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();
    public DbSet<Appointment> Appointments => Set<Appointment>();
    public DbSet<Service> Services => Set<Service>();
    public DbSet<ServiceCategory> ServiceCategories => Set<ServiceCategory>();
    public DbSet<Master> Masters => Set<Master>();
    public DbSet<MasterService> MasterServices => Set<MasterService>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AureliaDbContext).Assembly);
    }
}
