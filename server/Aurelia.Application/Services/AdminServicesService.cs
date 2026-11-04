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

public class AdminServicesService : IAdminServicesService
{
    private readonly IUnitOfWork _unitOfWork;

    public AdminServicesService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }
    public async Task<string> CreateServiceAsync(CreateServiceRequest request)
    {
        var service = new Service
        {
            Id = Guid.NewGuid(),
            Name = request.Name,
            CategoryId = request.CategoryId,
            Description = request.Description,
            DurationMinutes = request.DurationMinutes,
            Price = request.Price,
            IsActive = true
        };

        await _unitOfWork.Services.AddAsync(service);
        await _unitOfWork.SaveChangesAsync();

        return string.Empty;
    }

    public async Task<bool> DeleteServiceAsync(Guid id)
    {
        var service = await _unitOfWork.Services.GetByIdAsync(id);

        if (service is null) return false;

        _unitOfWork.Services.Remove(service);
        await _unitOfWork.SaveChangesAsync();

        return true;
    }

    public async Task<IReadOnlyList<AdminServiceDto>> GetAllServicesAsync(CancellationToken cancellationToken = default)
    {
        var services = await _unitOfWork.Services.GetAllWithCategoryAsync(cancellationToken);

        return services
            .Select(s => new AdminServiceDto 
            {
                Id = s.Id,
                Name = s.Name,
                Description = s.Description,
                DurationMinutes = s.DurationMinutes,
                Price = s.Price,
                IsActive = s.IsActive,
                CategoryId = s.CategoryId,
                CategoryName = s.Category.Name
            }
            )
            .ToList();
    }

    public async Task<bool> ToggleServiceStatusAsync(Guid id)
    {
        var service = await _unitOfWork.Services.GetByIdAsync(id);

        if (service is null) return false;

        service.IsActive = !service.IsActive;

        await _unitOfWork.SaveChangesAsync();

        return true;
    }

    public async Task<bool> UpdateServiceAsync(Guid id, UpdateServiceRequest request)
    {
        var service = await _unitOfWork.Services.GetByIdAsync(id);

        if (service is null) return false;

        service.Name = request.Name;
        service.Description = request.Description;
        service.Price = request.Price;
        service.CategoryId = request.CategoryId;
        service.DurationMinutes = request.DurationMinutes;

        await _unitOfWork.SaveChangesAsync();

        return true;
    }
}
