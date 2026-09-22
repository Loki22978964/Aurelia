using Aurelia.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Aurelia.Infrastructure.Persistence.Configurations;

public class MasterServiceConfiguration : IEntityTypeConfiguration<MasterService>
{
    public void Configure(EntityTypeBuilder<MasterService> builder)
    {
        builder.HasKey(ms => new { ms.MasterId, ms.ServiceId });

        builder.HasOne(ms => ms.Master)
            .WithMany(m => m.MasterServices)
            .HasForeignKey(ms => ms.MasterId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(ms => ms.Service)
            .WithMany(s => s.MasterServices)
            .HasForeignKey(ms => ms.ServiceId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}