using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Domain.Entities;
using Aurelia.Infrastructure.Persistence;
using Aurelia.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;

public class MasterRepository : Repository<Master>, IMasterRepository
{
    public MasterRepository(AureliaDbContext context) : base(context)
    {
    }

    // 1. Залишили лише один правильний метод із включенням User (для імені) та Services (для списку послуг)
    public async Task<IReadOnlyList<Master>> GetActiveMastersWithServicesAsync(CancellationToken cancellationToken = default)
    {
        return await _dbSet
            .Where(m => m.IsActive)
            .Include(m => m.User)
            .Include(m => m.MasterServices)
                .ThenInclude(ms => ms.Service)
            .ToListAsync(cancellationToken);
    }

    // 2. ДОДАНО ПРОПУЩЕНИЙ МЕТОД: Пошук майстрів за конкретною послугою + Include(m => m.User)
    public async Task<IReadOnlyList<Master>> GetActiveMastersByServiceAsync(Guid serviceId, CancellationToken cancellationToken = default)
    {
        return await _dbSet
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
        return await _context.Masters.FirstOrDefaultAsync(m => m.UserId == userId);
    }

    public Task<bool> ExistsByUserIdAsync(Guid userId) =>
        _context.Masters.AnyAsync(m => m.UserId == userId);
}