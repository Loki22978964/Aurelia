using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Domain.Entities;
using Aurelia.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Infrastructure.Repositories;

public class ServicesRepository : Repository<Service>, IServicesRepository
{
    public ServicesRepository(AureliaDbContext context) : base(context)
    {
    }

    public async Task<IReadOnlyList<Service>> GetAllWithCategoryAsync(CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .AsNoTracking()
            .Include(s => s.Category)
            .OrderBy(s => s.Name)
            .ToListAsync(cancellationToken);
    }
}
