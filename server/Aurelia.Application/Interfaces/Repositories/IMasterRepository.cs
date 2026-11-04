using Aurelia.Domain.Entities;
using System.Diagnostics.Metrics;

namespace Aurelia.Application.Interfaces.Repositories;

public interface IMasterRepository : IRepository<Master>
{
    Task<IReadOnlyList<Master>> GetActiveMastersWithServicesAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Master>> GetActiveMastersByServiceAsync(Guid serviceId, CancellationToken cancellationToken = default);
    Task<Master?> GetByIdWithServicesAsync(Guid id, CancellationToken cancellationToken = default);
    Task<bool> ExistsByUserIdAsync(Guid userId);
    Task<Master?> GetByUserIdAsync(Guid userId);
    Task<IReadOnlyList<Master>> GetAllWithServicesAsync(CancellationToken cancellationToken = default);
}