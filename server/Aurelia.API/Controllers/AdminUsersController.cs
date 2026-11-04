using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Aurelia.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin/users")]
public class AdminUsersController : ControllerBase
{
    private readonly IAdminUsersService _adminUsers;

    public AdminUsersController(IAdminUsersService adminUsers)
    {
        _adminUsers = adminUsers;
    }

    // GET api/admin/users/master-candidates?query=оле
    [HttpGet("master-candidates")]
    public async Task<ActionResult<IReadOnlyList<UserLookupDto>>> SearchMasterCandidates([FromQuery] string? query, CancellationToken cancellationToken)
    {
        var users = await _adminUsers.SearchMasterCandidatesAsync(query, cancellationToken);

        return Ok(users);
    }
}