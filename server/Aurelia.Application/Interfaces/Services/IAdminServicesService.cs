using Aurelia.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Interfaces.Services;

public interface IAdminServicesService
{
    Task<string> CreateServiceAsync(CreateServiceRequest request);
    Task<bool> UpdateServiceAsync(Guid id, UpdateServiceRequest request);
    Task<bool> ToggleServiceStatusAsync(Guid id);
    Task<bool> DeleteServiceAsync(Guid id);
    Task<IReadOnlyList<AdminServiceDto>> GetAllServicesAsync(CancellationToken cancellationToken = default);
}
