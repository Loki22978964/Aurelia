using Aurelia.Domain.Entities;
using System.Diagnostics.Metrics;

namespace Aurelia.Application.Interfaces;

public interface IMasterRepository : IRepository<Master>
{
    Task<IReadOnlyList<Master>> GetActiveMastersWithServicesAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Master>> GetActiveMastersByServiceAsync(Guid serviceId, CancellationToken cancellationToken = default);
    Task<Master?> GetByIdWithServicesAsync(Guid id, CancellationToken cancellationToken = default);
}