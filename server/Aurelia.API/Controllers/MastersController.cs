using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Infrastructure.Persistence;
using Aurelia.Infrastructure.Repositories;
using Microsoft.AspNetCore.Mvc;
using Superpower.Model;

namespace Aurelia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MastersController : ControllerBase
{
    private readonly IMastersService _mastersService;

    public MastersController(IMastersService mastersService)
    {
        _mastersService = mastersService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<MasterResponseDto>>> GetAllActiveMasters()
    {
        var result = await _mastersService.GetAllActiveMastersAsync();

        return Ok(result);
    }

    [HttpGet("by-service/{serviceId:guid}")]
    public async Task<ActionResult<IEnumerable<MasterBriefResponseDto>>> GetMastersByService(Guid serviceId)
    {
        var result = await _mastersService.GetMastersByServiceAsync(serviceId);

        return Ok(result);
    }

    [HttpGet("{id:guid}/slots")]
    public async Task<ActionResult<IEnumerable<TimeSlotDto>>> GetSlots(
    Guid id, [FromQuery] Guid serviceId, [FromQuery] DateOnly date)
    {
        var res = await _mastersService.GetSlotsAsync(id, serviceId, date);

        if (res is null) return NotFound();

        return Ok(res);
    }
}