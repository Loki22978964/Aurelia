using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces;
using Aurelia.Infrastructure.Persistence;
using Aurelia.Infrastructure.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Aurelia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MastersController : ControllerBase
{
    private readonly IUnitOfWork _unitOfWork;

    public MastersController(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<MasterResponseDto>>> GetAllActiveMasters()
    {
        var masters = await _unitOfWork.Masters.GetActiveMastersWithServicesAsync();

        var result = masters.Select(m => new MasterResponseDto
        {
            Id = m.Id,
            FullName = m.FullName,
            Title = m.Title,
            IsActive = m.IsActive,

            Services = m.MasterServices.Select(ms => ms.Service.Name).ToList()
        });

        return Ok(result);
    }

    [HttpGet("by-service/{serviceId:guid}")]
    public async Task<ActionResult<IEnumerable<MasterBriefResponseDto>>> GetMastersByService(Guid serviceId)
    {
        var masters = await _unitOfWork.Masters.GetActiveMastersByServiceAsync(serviceId);

        var result = masters.Select(m => new MasterBriefResponseDto
        {
            Id = m.Id,
            FullName = m.FullName,
            Title = m.Title,
            IsActive = m.IsActive
        });

        return Ok(result);
    }
}