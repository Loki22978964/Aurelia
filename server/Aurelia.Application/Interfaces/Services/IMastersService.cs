using Aurelia.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Interfaces.Services;

public interface IMastersService
{
    Task<IEnumerable<MasterResponseDto>> GetAllActiveMastersAsync();
    Task<IEnumerable<MasterBriefResponseDto>> GetMastersByServiceAsync(Guid serviceId);
    Task<IEnumerable<TimeSlotDto>?> GetSlotsAsync(Guid masterId, Guid serviceId, DateOnly date);

}
