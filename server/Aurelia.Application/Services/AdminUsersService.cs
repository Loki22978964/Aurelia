using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;

namespace Aurelia.Application.Services;

public class AdminUsersService : IAdminUsersService
{
    private const int MaxResults = 20;

    private readonly IUnitOfWork _unitOfWork;

    public AdminUsersService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<UserLookupDto>> SearchMasterCandidatesAsync(string? query, CancellationToken cancellationToken = default)
    {
        var users = await _unitOfWork.Users.SearchMasterCandidatesAsync(query?.Trim(), MaxResults, cancellationToken);

        return users
            .Select(u => new UserLookupDto(u.Id, u.FullName, u.Email))
            .ToList();
    }
}
