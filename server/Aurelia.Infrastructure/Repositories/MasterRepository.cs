using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Domain.Entities;
using Aurelia.Infrastructure.Persistence;
using Aurelia.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Aurelia.Infrastructure.Repositories;

public class MasterRepository : Repository<Master>, IMasterRepository
{
    public MasterRepository(AureliaDbContext context) : base(context)
    {
    }

    public async Task<IReadOnlyList<Master>> GetActiveMastersWithServicesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .AsNoTracking()
            .Where(m => m.IsActive)
            .Include(m => m.User)
            .Include(m => m.MasterServices)
                .ThenInclude(ms => ms.Service)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Master>> GetActiveMastersByServiceAsync(Guid serviceId, CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .AsNoTracking()
            .Where(m => m.IsActive && m.MasterServices.Any(ms => ms.ServiceId == serviceId))
            .Include(m => m.User) 
            .ToListAsync(cancellationToken);
    }

    public async Task<Master?> GetByIdWithServicesAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .Include(m => m.MasterServices)
            .Include(m => m.User)
            .FirstOrDefaultAsync(m => m.Id == id, cancellationToken);
    }

    public async Task<Master?> GetByUserIdAsync(Guid userId)
    {
        return await _context.Masters.AsNoTracking().FirstOrDefaultAsync(m => m.UserId == userId);
    }

    public Task<bool> ExistsByUserIdAsync(Guid userId) =>
        _context.Masters.AnyAsync(m => m.UserId == userId);

    public async Task<IReadOnlyList<Master>> GetAllWithServicesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .AsNoTracking()
            .Include(m => m.User)
            .Include(m => m.MasterServices)
                .ThenInclude(ms => ms.Service)
            .ToListAsync(cancellationToken);
    }
}