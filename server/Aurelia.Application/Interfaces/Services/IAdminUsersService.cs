using Aurelia.Application.DTOs;

namespace Aurelia.Application.Interfaces.Services;

public interface IAdminUsersService
{
    Task<IReadOnlyList<UserLookupDto>> SearchMasterCandidatesAsync(string? query, CancellationToken cancellationToken = default);
}
