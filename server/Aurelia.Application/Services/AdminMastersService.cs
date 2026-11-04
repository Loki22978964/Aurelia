using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Services;

public class AdminMastersService : IAdminMastersService
{
    private readonly IUnitOfWork _unitOfWork;
    public AdminMastersService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<string> CreateMasterProfileAsync(CreateMasterRequest request)
    {
        var user = await _unitOfWork.Users.GetByIdAsync(request.UserId);
        if (user is null)
            return "User not found";

        if (user.Role == Domain.Enums.UserRole.Admin)
            return "Admin cannot be assigned as a master.";

        var alreadyMaster = await _unitOfWork.Masters.ExistsByUserIdAsync(request.UserId);
        if (alreadyMaster)
            return "This user is already a master.";

        var newMaster = new Master
        {
            Id = Guid.NewGuid(),
            UserId = user.Id,
            Title = request.Title,
            IsActive = true,
            MasterServices = request.ServiceIds
            .Select(id => new MasterService { ServiceId = id })
            .ToList()
        };

        user.Role = Domain.Enums.UserRole.Master;

        await _unitOfWork.Masters.AddAsync(newMaster);
        await _unitOfWork.SaveChangesAsync();

        return string.Empty;
    }

    public async Task<bool> DeleteMasterAsync(Guid id)
    {
        var master = await _unitOfWork.Masters.GetByIdWithServicesAsync(id);

        if (master is null)
        {
            return false;
        }

        _unitOfWork.Masters.Remove(master);

        await _unitOfWork.SaveChangesAsync();

        return true;
    }

    public async Task<IReadOnlyList<MasterResponseDto>> GetAllMastersAsync(CancellationToken cancellationToken = default)
    {
        var masters = await _unitOfWork.Masters.GetAllWithServicesAsync(cancellationToken);

        return masters.Select(m => new MasterResponseDto
        {
            Id = m.Id,
            FullName = m.User.FullName,
            Title = m.Title,
            IsActive = m.IsActive,
            Services = m.MasterServices.Select(ms => ms.Service.Name).ToList()
        }).ToList();
    }

    public async Task<bool> ToggleMasterStatusAsync(Guid id)
    {
        var master = await _unitOfWork.Masters.GetByIdAsync(id);

        if (master is null)
        {
            return false;
        }

        master.IsActive = !master.IsActive;

        await _unitOfWork.SaveChangesAsync();

        return true;
    }

    public async Task<bool> UpdateMasterAsync(Guid id, UpdateMasterRequest request)
    {
        var master = await _unitOfWork.Masters.GetByIdWithServicesAsync(id);

        if (master is null)
        {
            return false;
        }

        master.User.FullName = request.FullName;
        master.Title = request.Title;

        master.MasterServices.Clear();

        foreach (var serviceId in request.ServiceIds)
        {
            master.MasterServices.Add(new MasterService { ServiceId = serviceId });
        }

        await _unitOfWork.SaveChangesAsync();

        return true;
    }
}