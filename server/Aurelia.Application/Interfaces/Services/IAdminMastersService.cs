using Aurelia.Application.DTOs;

namespace Aurelia.Application.Interfaces.Services;

public interface IAdminMastersService
{
    Task<string> CreateMasterProfileAsync(CreateMasterRequest request);
    Task<bool> UpdateMasterAsync(Guid id,  UpdateMasterRequest request);
    Task<bool> ToggleMasterStatusAsync(Guid id);
    Task<bool> DeleteMasterAsync(Guid id);
    Task<IReadOnlyList<MasterResponseDto>> GetAllMastersAsync(CancellationToken cancellationToken = default);
}
