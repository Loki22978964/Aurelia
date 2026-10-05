namespace Aurelia.Application.Interfaces;

public interface IUnitOfWork : IDisposable
{
    IMasterRepository Masters { get; }
    ICategoriesRepository Categories { get; }
    IServicesRepository Services { get; }

    IUserRepository Users { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
