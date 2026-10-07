using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Services;

public class ClientAppointmentsService : IClientAppointmentsService
{
    private readonly IUnitOfWork _unitOfWork;

    public ClientAppointmentsService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }
    public async Task<bool> CancelAppointmentAsync(Guid appointmentId, Guid userId)
    {
        var appointment = await _unitOfWork.Appointments.GetByIdAsync(appointmentId);

        if (appointment is null || appointment.UserId != userId)
            return false;

        if (appointment.Status != AppointmentStatus.Pending &&
            appointment.Status != AppointmentStatus.Confirmed)
            return false;

        appointment.Status = AppointmentStatus.Cancelled;
        await _unitOfWork.SaveChangesAsync();

        return true;
    }

    public async Task<IEnumerable<AppointmentResponseDto>> GetMyAppointmentsAsync(Guid userId)
    {
        var appointments = await _unitOfWork.Appointments.GetByUserIdWithDetailsAsync(userId);

        return appointments
            .OrderByDescending(a => a.DateTimeUtc)
            .Select(a => new AppointmentResponseDto
            {
                Id = a.Id,
                AppointmentDate = a.DateTimeUtc,
                EndTimeUtc = a.EndTimeUtc,
                Status = a.Status.ToString(),
                Notes = a.Notes,
                ServiceId = a.ServiceId,
                ServiceName = a.Service.Name,
                ClientId = a.UserId,
                ClientName = a.User.FullName,
                MasterId = a.MasterId,
                MasterName = a.Master.User.FullName,
                Price = a.TotalPrice
            })
            .ToList();
    }
}
