using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics.Metrics;

namespace Aurelia.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin/masters")]
public class AdminMastersController : ControllerBase
{
    private readonly IAdminMastersService _adminMastersService;

    public AdminMastersController(IAdminMastersService adminMastersService)
    {
        _adminMastersService = adminMastersService;
    }
    
    [HttpPost]
    public async Task<IActionResult> CreateMaster([FromBody] CreateMasterRequest request)
    {
        var res = await _adminMastersService.CreateMasterProfileAsync(request);

        if (!string.IsNullOrEmpty(res))
        {
            return BadRequest(new { message = res });
        }

        return Ok();
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateMaster(Guid id, [FromBody] UpdateMasterRequest request)
    {
        var res = await _adminMastersService.UpdateMasterAsync(id, request);

        if (!res)
        {
            return NotFound(res);        }

        return Ok();
    }

    [HttpPatch("{id:guid}/toggle-status")]
    public async Task<IActionResult> ToggleStatus(Guid id)
    {
        var res = await _adminMastersService.ToggleMasterStatusAsync(id);

        if (!res) return NotFound();

        return Ok();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteMaster(Guid id)
    {
        var res = await _adminMastersService.DeleteMasterAsync(id);

        if(!res) return NotFound();

        return NoContent();
    }

    [HttpGet]
    public async Task<IReadOnlyList<MasterResponseDto>> GetAllMasters(CancellationToken cancellationToken)
    {
        var res = await _adminMastersService.GetAllMastersAsync(cancellationToken);

        return res;
    }
}