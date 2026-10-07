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

public class AppointmentService : IAppointmentService
{
    private readonly IUnitOfWork _unitOfWork;

    public AppointmentService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid?> CreateAppointmentAsync(CreateAppointmentRequest request, Guid userId)
    {
        var service = await _unitOfWork.Services.GetByIdAsync(request.ServiceId);
        if (service is null) return null;

        var endTimeUtc = request.StartTimeUtc.AddMinutes(service.DurationMinutes);

        var isOverlap = await _unitOfWork.Appointments.HasOverlappingAppointmentsAsync(request.MasterId, request.StartTimeUtc, endTimeUtc);

        if (!isOverlap)
        {
            var appointment = new Appointment
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                MasterId = request.MasterId,
                ServiceId = request.ServiceId,
                DateTimeUtc = request.StartTimeUtc,
                EndTimeUtc = endTimeUtc,
                TotalPrice = service.Price,
                Status = AppointmentStatus.Pending,
                Notes = request.Notes,
                CreatedAtUtc = DateTime.UtcNow
            };

            await _unitOfWork.Appointments.AddAsync(appointment);
            await _unitOfWork.SaveChangesAsync();

            return appointment.Id;
        }

        return null;
    }
}
