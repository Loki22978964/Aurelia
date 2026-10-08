using Aurelia.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Interfaces.Repositories;

public interface IAppointmentRepository : IRepository<Appointment>
{
    Task<bool> HasOverlappingAppointmentsAsync(Guid masterId, DateTime startTimeUtc, DateTime endTimeUtc);
    Task<IEnumerable<Appointment>> GetAllWithDetailsAsync();
    Task<IEnumerable<Appointment>> GetByMasterIdWithDetailsAsync(Guid masterId);
    Task<IEnumerable<Appointment>> GetByUserIdWithDetailsAsync(Guid userIdId);
    Task<IReadOnlyList<Appointment>> GetActiveByMasterInRangeAsync(Guid masterId, DateTime fromUtc, DateTime toUtc);
}
