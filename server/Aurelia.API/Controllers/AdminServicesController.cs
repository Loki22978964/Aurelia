using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces;
using Aurelia.Domain.Entities;
using Aurelia.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;

namespace Aurelia.API.Controllers;

[ApiController]
[Route("api/admin/services")]
public class AdminServicesController : ControllerBase
{
    private readonly IUnitOfWork _unitOfWork;

    public AdminServicesController(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    [HttpPost]
    public async Task<IActionResult> CreateService([FromBody] CreateServiceRequest request)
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

        return Ok();
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateService(Guid id, [FromBody] UpdateServiceRequest request)
    {
        var service = await _unitOfWork.Services.GetByIdAsync(id);

        if (service is null) return NotFound();

        service.Name = request.Name;
        service.Description = request.Description;
        service.Price = request.Price;
        service.CategoryId = request.CategoryId;
        service.DurationMinutes = request.DurationMinutes;

        await _unitOfWork.SaveChangesAsync();

        return NoContent();
    }

    [HttpPatch("{id:guid}/toggle-status")]
    public async Task<IActionResult> ToggleStatus(Guid id)
    {
        var service = await _unitOfWork.Services.GetByIdAsync(id);

        if (service is null) return NotFound();

        service.IsActive = !service.IsActive;

        await _unitOfWork.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteService(Guid id)
    {
        var service = await _unitOfWork.Services.GetByIdAsync(id);

        if (service is null) return NotFound();

        _unitOfWork.Services.Remove(service); 
        await _unitOfWork.SaveChangesAsync();

        return NoContent();
    }
}
