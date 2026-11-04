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

public class CategoriesRepository : Repository<ServiceCategory>, ICategoriesRepository
{
    public CategoriesRepository(AureliaDbContext context) : base(context) { }

    public async Task<IReadOnlyList<ServiceCategory>> GetAllWithActiveServicesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .AsNoTracking()
            .Include(c => c.Services.Where(s => s.IsActive))
            .ToListAsync(cancellationToken);
    }

    public async Task<bool> HasServicesAsync(Guid categoryId, CancellationToken cancellationToken = default) =>
       await _context.Set<Service>().AnyAsync(s => s.CategoryId == categoryId, cancellationToken);
}
