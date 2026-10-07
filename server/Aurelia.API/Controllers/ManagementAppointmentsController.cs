using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Aurelia.API.Controllers;

[ApiController]
[Route("api/management/appointments")]
[Authorize(Roles = "Admin, Master")]
public class ManagementAppointmentsController : ControllerBase
{
    private readonly IManagementAppointmentsService _appointmentsService;

    public ManagementAppointmentsController(IManagementAppointmentsService appointmentsService)
    {
        _appointmentsService = appointmentsService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAppointments()
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier)
                        ?? User.FindFirstValue("sub");

        if (!Guid.TryParse(userIdClaim, out Guid userId)) return Unauthorized();

        var role = User.FindFirstValue(ClaimTypes.Role);

        var result = await _appointmentsService.GetAppointmentsAsync(userId, role!);
        return Ok(result);
    }

    [HttpPatch("{id:guid}/status")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] AppointmentStatus request)
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier)
                        ?? User.FindFirstValue("sub");


        if (!Guid.TryParse(userIdClaim, out Guid userId)) return Unauthorized();

        var role = User.FindFirstValue(ClaimTypes.Role);

        var isSuccess = await _appointmentsService.UpdateAppointmentStatusAsync(id, request, userId, role!);

        if (!isSuccess)
        {
            return BadRequest(new { message = "Failed to update the status. The record was not found, or access rights are missing." });
        }

        return NoContent();
    }
}
