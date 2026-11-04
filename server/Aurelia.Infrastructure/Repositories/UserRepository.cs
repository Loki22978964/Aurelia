using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Domain.Entities;
using Aurelia.Domain.Enums;
using Aurelia.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Infrastructure.Repositories;

internal class UserRepository : Repository<User> , IUserRepository
{
    public UserRepository(AureliaDbContext context) : base(context)
    {
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        return await _dbSet
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Email == email);
    }

    public async Task<bool> IsEmailUniqueAsync(string email)
    {
        return !(await _dbSet.AnyAsync(u => u.Email == email));
    }

    public async Task<IReadOnlyList<User>> SearchMasterCandidatesAsync(string? query, int take, CancellationToken cancellationToken = default)
    {
        var users = _dbSet
            .AsNoTracking()
            .Where(u => u.Role == UserRole.Client && u.MasterProfile == null);

        if (!string.IsNullOrWhiteSpace(query))
        {
            var pattern = $"%{query}%";
            users = users.Where(u =>
                EF.Functions.ILike(u.FullName, pattern) ||
                EF.Functions.ILike(u.Email, pattern));
        }

        return await users
            .OrderBy(u => u.FullName)
            .Take(take)
            .ToListAsync(cancellationToken);
    }
}
