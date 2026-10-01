using Aurelia.Application.Interfaces;
using Aurelia.Domain.Entities;
using Aurelia.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Infrastructure.Repositories;

public class MasterRepository : Repository<Master>, IMasterRepository
{
    public MasterRepository(AureliaDbContext context) : base(context)
    {
    }

    public async Task<IReadOnlyList<Master>> GetActiveMastersWithServicesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .Where(m => m.IsActive)
            .Include(m => m.MasterServices)
                .ThenInclude(ms => ms.Service)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Master>> GetActiveMastersByServiceAsync(Guid serviceId, CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .Where(m => m.IsActive && m.MasterServices.Any(ms => ms.ServiceId == serviceId))
            .ToListAsync(cancellationToken);
    }

    public async Task<Master?> GetByIdWithServicesAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .Include(m => m.MasterServices)
            .FirstOrDefaultAsync(m => m.Id == id, cancellationToken);
    }
}
