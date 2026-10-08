using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Services;

public class MastersService : IMastersService
{
    private const int WorkStartHour = 9;
    private const int WorkEndHour = 18;
    private const int StepMinutes = 30;
    private static readonly TimeZoneInfo Tz = TimeZoneInfo.FindSystemTimeZoneById("Europe/Kyiv");

    private readonly IUnitOfWork _unitOfWork;

    public MastersService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<MasterResponseDto>> GetAllActiveMastersAsync()
    {
        var masters = await _unitOfWork.Masters.GetActiveMastersWithServicesAsync();

        var result = masters.Select(m => new MasterResponseDto
        {
            Id = m.Id,
            FullName = m.User.FullName,
            Title = m.Title,
            IsActive = m.IsActive,

            Services = m.MasterServices.Select(ms => ms.Service.Name).ToList()
        });

        return result;
    }

    public async Task<IEnumerable<MasterBriefResponseDto>> GetMastersByServiceAsync(Guid serviceId)
    {
        var masters = await _unitOfWork.Masters.GetActiveMastersByServiceAsync(serviceId);

        var result = masters.Select(m => new MasterBriefResponseDto
        {
            Id = m.Id,
            FullName = m.User.FullName,
            Title = m.Title,
            IsActive = m.IsActive
        });

        return result;
    }

    public async Task<IEnumerable<TimeSlotDto>?> GetSlotsAsync(Guid masterId, Guid serviceId, DateOnly date)
    {
        var master = await _unitOfWork.Masters.GetByIdAsync(masterId);
        var service = await _unitOfWork.Services.GetByIdAsync(serviceId);

        if (master is null || !master.IsActive || service is null || !service.IsActive)
            return null;

        if(date.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday)
        {
            return new List<TimeSlotDto>();
        }

        var dayStartUtc = TimeZoneInfo.ConvertTimeToUtc(date.ToDateTime(new TimeOnly(WorkStartHour, 0)), Tz);
        var dayEndUtc = TimeZoneInfo.ConvertTimeToUtc(date.ToDateTime(new TimeOnly(WorkEndHour, 0)), Tz);

        var busy = await _unitOfWork.Appointments.GetActiveByMasterInRangeAsync(masterId, dayStartUtc, dayEndUtc);

        var duration = TimeSpan.FromMinutes(service.DurationMinutes);
        var nowUtc = DateTime.UtcNow;
        var slots = new List<TimeSlotDto>();

        for (var start = dayStartUtc; start + duration <= dayEndUtc; start = start.AddMinutes(StepMinutes))
        {
            var end = start + duration;
            var isBusy = busy.Any(a => a.DateTimeUtc < end && a.EndTimeUtc > start);

            slots.Add(new TimeSlotDto
            {
                StartTimeUtc = start,
                EndTimeUtc = end,
                IsAvailable = !isBusy && start > nowUtc
            });
        }

        return slots;
    }
}
