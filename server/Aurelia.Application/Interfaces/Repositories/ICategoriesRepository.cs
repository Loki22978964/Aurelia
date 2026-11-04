using Aurelia.Domain.Entities;

namespace Aurelia.Application.Interfaces.Repositories;

public interface ICategoriesRepository : IRepository<ServiceCategory>
{
    Task<IReadOnlyList<ServiceCategory>> GetAllWithActiveServicesAsync(CancellationToken cancellationToken = default);
    Task<bool> HasServicesAsync(Guid categoryId, CancellationToken cancellationToken = default);
}
