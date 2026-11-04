using Aurelia.Domain.Entities;

namespace Aurelia.Application.Interfaces.Repositories;

public interface IServicesRepository : IRepository<Service>
{
    Task<IReadOnlyList<Service>> GetAllWithCategoryAsync(CancellationToken cancellationToken = default);
}
