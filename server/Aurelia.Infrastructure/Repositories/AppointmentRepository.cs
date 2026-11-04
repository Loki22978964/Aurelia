using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Domain.Entities;
using Aurelia.Domain.Enums;
using Aurelia.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Aurelia.Infrastructure.Repositories;

internal class AppointmentRepository : Repository<Appointment>, IAppointmentRepository
{
    public AppointmentRepository(AureliaDbContext context) : base(context)
    {
    }

    public async Task<IReadOnlyList<Appointment>> GetActiveByMasterInRangeAsync(Guid masterId, DateTime fromUtc, DateTime toUtc)
    {
        return await _dbSet
            .AsNoTracking()
            .Where(a => a.MasterId == masterId
                     && a.Status != AppointmentStatus.Cancelled
                     && a.DateTimeUtc < toUtc
                     && a.EndTimeUtc > fromUtc)
            .ToListAsync();
    }

    public async Task<IEnumerable<Appointment>> GetAllWithDetailsAsync()
    {
        return await _dbSet
            .AsNoTracking()
            .Include(a => a.Service)
            .Include(a => a.User)
            .Include(a => a.Master)
            .ThenInclude(a => a.User)
                    .ToListAsync();
    }

    public async Task<IEnumerable<Appointment>> GetByMasterIdWithDetailsAsync(Guid masterId)
    {
        return await _dbSet
            .AsNoTracking()
            .Where(a => a.MasterId == masterId)
            .Include(a => a.Service)
            .Include(a => a.User)
            .Include(a => a.Master)
            .ThenInclude(a => a.User)
            .ToListAsync();
    }

    public async Task<IEnumerable<Appointment>> GetByUserIdWithDetailsAsync(Guid userId)
    {
        return await _dbSet
            .AsNoTracking()
            .Where(a => a.UserId == userId)
            .Include(a => a.Service)
            .Include(a => a.User)
            .Include(a => a.Master)
                .ThenInclude(m => m.User)
            .ToListAsync();
    }

    public async Task<bool> HasOverlappingAppointmentsAsync(Guid masterId, DateTime startTimeUtc, DateTime endTimeUtc)
    {
        return await _dbSet.AnyAsync(a =>
                    a.MasterId == masterId &&
                    a.Status != Domain.Enums.AppointmentStatus.Cancelled &&
                    a.DateTimeUtc < endTimeUtc &&
                    a.EndTimeUtc > startTimeUtc);
    }
}
