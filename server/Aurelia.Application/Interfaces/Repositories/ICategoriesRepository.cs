using Aurelia.Domain.Entities;

namespace Aurelia.Application.Interfaces.Repositories;

public interface ICategoriesRepository
{
    Task<IReadOnlyList<ServiceCategory>> GetAllWithActiveServicesAsync(CancellationToken cancellationToken = default);
}
