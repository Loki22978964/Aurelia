namespace Aurelia.Application.Interfaces.Repositories;

public interface IUnitOfWork : IDisposable
{
    IMasterRepository Masters { get; }
    ICategoriesRepository Categories { get; }
    IServicesRepository Services { get; }
    IAppointmentRepository Appointments { get; }

    IUserRepository Users { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
