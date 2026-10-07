using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Domain.Entities;
using Aurelia.Infrastructure.Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Infrastructure.Repositories;

public class ServicesRepository : Repository<Service>, IServicesRepository
{
    public ServicesRepository(AureliaDbContext context) : base(context)
    {
    }
}
