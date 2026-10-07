using Aurelia.Application.DTOs;
using Aurelia.Domain.Enums;

namespace Aurelia.Application.Interfaces.Services;

public interface IManagementAppointmentsService
{
    Task<IEnumerable<AppointmentResponseDto>> GetAppointmentsAsync(Guid userId, string role);
    Task<bool> UpdateAppointmentStatusAsync(Guid appointmentId, AppointmentStatus newStatus, Guid userId, string role);
}
