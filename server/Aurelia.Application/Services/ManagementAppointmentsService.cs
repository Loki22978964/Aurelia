using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Entities;
using Aurelia.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Services;

public class ManagementAppointmentsService : IManagementAppointmentsService
{
    private readonly IUnitOfWork _unitOfWork;

    public ManagementAppointmentsService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<AppointmentResponseDto>> GetAppointmentsAsync(Guid userId, string role)
    {
        IEnumerable<Appointment> appointments = new List<Appointment>();

        if (role == "Admin")
        {
            appointments = await _unitOfWork.Appointments.GetAllWithDetailsAsync();
        }
        else if (role == "Master")
        {
            var master = await _unitOfWork.Masters.GetByUserIdAsync(userId);

            if (master != null)
            {
                appointments = await _unitOfWork.Appointments.GetByMasterIdWithDetailsAsync(master.Id);
            }
        }

        var result = appointments.Select(a => new AppointmentResponseDto
        {
            Id = a.Id,
            AppointmentDate = a.DateTimeUtc, 
            EndTimeUtc = a.EndTimeUtc,
            Status = a.Status.ToString(),
            ServiceId = a.ServiceId,
            Notes = a.Notes,
            ServiceName = a.Service.Name,
            ClientId = a.UserId,
            ClientName = a.User.FullName,
            MasterId = a.MasterId,
            MasterName = a.Master.User.FullName,
            Price = a.TotalPrice 
        });

        return result;
    }

    public async Task<bool> UpdateAppointmentStatusAsync(Guid appointmentId, AppointmentStatus newStatus, Guid userId, string role)
    {
        var appointment = await _unitOfWork.Appointments.GetByIdAsync(appointmentId);

        if (appointment == null)
        {
            return false;
        }

        if (role == "Master")
        {
            var master = await _unitOfWork.Masters.GetByUserIdAsync(userId);

            if (master == null)
            {
                return false;
            }

            if (appointment.MasterId != master.Id)
            {
                return false;
            }
        }

        appointment.Status = newStatus;

        await _unitOfWork.SaveChangesAsync();

        return true;
    }
}
