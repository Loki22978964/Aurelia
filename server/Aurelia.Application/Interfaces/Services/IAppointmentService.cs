using Aurelia.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Interfaces.Services;

public interface IAppointmentService
{
    Task<Guid?> CreateAppointmentAsync(CreateAppointmentRequest request, Guid userId);
}
