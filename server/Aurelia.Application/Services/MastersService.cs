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
}
