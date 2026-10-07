using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Domain.Entities;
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

    public async Task<User> GetByEmailAsync(string email)
    {
        return await _dbSet.FirstOrDefaultAsync(u => u.Email == email);
    }

    public async Task<bool> IsEmailUniqueAsync(string email)
    {
        return !(await _dbSet.AnyAsync(u => u.Email == email));
    }
}
