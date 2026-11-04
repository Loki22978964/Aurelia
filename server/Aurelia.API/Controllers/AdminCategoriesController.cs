using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Aurelia.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin/categories")]
public class AdminCategoriesController : ControllerBase
{
    private readonly IAdminCategoriesService _adminCategories;

    public AdminCategoriesController(IAdminCategoriesService adminCategories)
    {
        _adminCategories = adminCategories;
    }

    [HttpPost]
    public async Task<IActionResult> CreateCategory([FromBody] CreateCategoryRequest request, CancellationToken cancellationToken)
    {
        var id = await _adminCategories.CreateCategoryAsync(request, cancellationToken);

        return StatusCode(StatusCodes.Status201Created, new { id });
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateCategory(Guid id, [FromBody] UpdateCategoryRequest request, CancellationToken cancellationToken)
    {
        var updated = await _adminCategories.UpdateCategoryAsync(id, request, cancellationToken);

        if (!updated) return NotFound();

        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteCategory(Guid id, CancellationToken cancellationToken)
    {
        var result = await _adminCategories.DeleteCategoryAsync(id, cancellationToken);

        return result switch
        {
            DeleteCategoryResult.Deleted => NoContent(),
            DeleteCategoryResult.NotFound => NotFound(),
            DeleteCategoryResult.HasServices => Conflict(new
            {
                message = "The category still has services. Move or delete them first."
            }),
            _ => Problem("Unexpected result.")
        };
    }
}
