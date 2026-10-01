using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces;
using Aurelia.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Aurelia.API.Controllers;

[ApiController]
[Route("api/admin/masters")]
public class AdminMastersController : ControllerBase
{
    private readonly IUnitOfWork _unitOfWork;

    public AdminMastersController(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    [HttpPost]
    public async Task<IActionResult> CreateMaster([FromBody] CreateMasterRequest request)
    {
        var newMaster = new Master
        {
            Id = Guid.NewGuid(),
            FullName = request.FullName,
            Title = request.Title,
            IsActive = true,
            MasterServices = request.ServiceIds.Select(id => new MasterService
            {
                ServiceId = id
            }).ToList()
        };

        await _unitOfWork.Masters.AddAsync(newMaster);
        await _unitOfWork.SaveChangesAsync();

        return Ok();
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateMaster(Guid id, [FromBody] UpdateMasterRequest request)
    {
        var master = await _unitOfWork.Masters.GetByIdWithServicesAsync(id);

        if (master is null)
        {
            return NotFound();
        }

        master.FullName = request.FullName;
        master.Title = request.Title;

        master.MasterServices.Clear();

        foreach (var serviceId in request.ServiceIds)
        {
            master.MasterServices.Add(new MasterService { ServiceId = serviceId });
        }

        await _unitOfWork.SaveChangesAsync();

        return Ok();
    }

    [HttpPatch("{id:guid}/toggle-status")]
    public async Task<IActionResult> ToggleStatus(Guid id)
    {
        var master = await _unitOfWork.Masters.GetByIdAsync(id);

        if (master is null)
        {
            return NotFound();
        }

        master.IsActive = !master.IsActive;

        await _unitOfWork.SaveChangesAsync();

        return Ok();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteMaster(Guid id)
    {
        var master = await _unitOfWork.Masters.GetByIdWithServicesAsync(id);

        if (master is null)
        {
            return NotFound();
        }

        _unitOfWork.Masters.Remove(master);

        await _unitOfWork.SaveChangesAsync();

        return NoContent();
    }
}