using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.DTOs;

public record CreateAppointmentRequest(
    Guid MasterId,
    Guid ServiceId,
    DateTime StartTimeUtc,
    string? Notes
);