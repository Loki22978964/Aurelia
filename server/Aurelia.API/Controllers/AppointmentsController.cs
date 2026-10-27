using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace Aurelia.API.Controllers;

[ApiController]
[Route("api/appointments")]
[Authorize]
public class AppointmentsController : ControllerBase
{
    private readonly IAppointmentService _appointmentService;
    private readonly IClientAppointmentsService _clientAppointmentsService;

    public AppointmentsController(IAppointmentService appointmentService, IClientAppointmentsService clientAppointmentsService)
    {
        _appointmentService = appointmentService;
        _clientAppointmentsService = clientAppointmentsService;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateAppointmentRequest request)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized(new { message = "Unable to identify the user." });
        }

        var appointmentId = await _appointmentService.CreateAppointmentAsync(request, userId);

        if (appointmentId is null)
        {
            return BadRequest(new { message = "The selected specialist is currently busy, or the service was not found." });
        }

        return Ok(new { id = appointmentId });
    }

    [HttpGet("my")]
    public async Task<ActionResult<IEnumerable<AppointmentResponseDto>>> GetMy()
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized(new { message = "Unable to identify the user." });
        }

        var result = await _clientAppointmentsService.GetMyAppointmentsAsync(userId);

        return Ok(result);
    }

    [HttpPatch("{id:guid}/cancel")]
    public async Task<IActionResult> Cancel(Guid id)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized(new { message = "Unable to identify the user." });
        }

        var res = await _clientAppointmentsService.CancelAppointmentAsync(id, userId);

        if (!res) return NotFound();

        return NoContent();
    }

    private bool TryGetUserId(out Guid userId)
    {
        var value = User.FindFirst(ClaimTypes.NameIdentifier)?.Value
                 ?? User.FindFirst(JwtRegisteredClaimNames.Sub)?.Value
                 ?? User.FindFirst("sub")?.Value;

        return Guid.TryParse(value, out userId);
    }
}
