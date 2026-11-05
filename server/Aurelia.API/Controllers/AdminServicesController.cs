using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Entities;
using Aurelia.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Aurelia.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin/services")]
public class AdminServicesController : ControllerBase
{
    private readonly IAdminServicesService _adminServices;

    public AdminServicesController(IAdminServicesService adminServices)
    {
        _adminServices = adminServices;
    }

    [HttpPost]
    public async Task<IActionResult> CreateService([FromBody] CreateServiceRequest request)
    {
        var id = await _adminServices.CreateServiceAsync(request);

        return StatusCode(StatusCodes.Status201Created, new { id });
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateService(Guid id, [FromBody] UpdateServiceRequest request)
    {
        var res = await _adminServices.UpdateServiceAsync(id, request);

        if (!res) return NotFound();

        return Ok();
    }

    [HttpPatch("{id:guid}/toggle-status")]
    public async Task<IActionResult> ToggleStatus(Guid id)
    {
        var res = await _adminServices.ToggleServiceStatusAsync(id);

        if(!res) return NotFound();

        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteService(Guid id)
    {
        var res = await _adminServices.DeleteServiceAsync(id);

        if (!res) return NotFound(); 

        return Ok();
    }

    [HttpGet]
    public async Task<IReadOnlyList<AdminServiceDto>> GetAllServices(CancellationToken cancellationToken)
    {
        var res = await _adminServices.GetAllServicesAsync(cancellationToken);

        return res;
    }
}
