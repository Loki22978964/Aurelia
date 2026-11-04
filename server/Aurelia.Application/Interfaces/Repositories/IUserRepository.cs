using Aurelia.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Interfaces.Repositories;

public interface IUserRepository : IRepository<User>
{
    Task<User?> GetByEmailAsync(string email);
    Task<bool> IsEmailUniqueAsync(string email);

    /// <summary>
    /// Clients without a master profile, filtered by name or email. Read-only (AsNoTracking).
    /// </summary>
    Task<IReadOnlyList<User>> SearchMasterCandidatesAsync(string? query, int take, CancellationToken cancellationToken = default);

}
