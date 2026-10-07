using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Infrastructure.Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Infrastructure.Repositories;

public class UnitOfWork : IUnitOfWork
{
    private readonly AureliaDbContext _context;
    private IMasterRepository? _masters;
    private IServicesRepository? _services;
    private ICategoriesRepository? _categories;
    private IUserRepository? _users;
    private IAppointmentRepository? _appointments;

    public UnitOfWork(AureliaDbContext context)
    {
        _context = context;
    }

    public IMasterRepository Masters => _masters ??= new MasterRepository(_context);

    public ICategoriesRepository Categories => _categories ??= new CategoriesRepository(_context);

    public IServicesRepository Services => _services ??= new ServicesRepository(_context);
    
    public IUserRepository Users => _users ??= new UserRepository(_context);

    public IAppointmentRepository Appointments => _appointments ??= new AppointmentRepository(_context);

    public async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        return await _context.SaveChangesAsync(cancellationToken);
    }

    public void Dispose()
    {
        _context.Dispose();
        GC.SuppressFinalize(this);
    }
}
