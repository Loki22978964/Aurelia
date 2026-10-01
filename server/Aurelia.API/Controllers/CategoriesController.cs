using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces;
using Aurelia.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Aurelia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly IUnitOfWork _unitOfWork;

    public CategoriesController(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CategoryResponseDto>>> GetAllCategories()
    {
        var categories = await _unitOfWork.Categories.GetAllWithActiveServicesAsync();

        var categoriesDto = categories.Select(x => new CategoryResponseDto
        {
            Id = x.Id,
            Name = x.Name,
            Description = x.Description,
            Services = x.Services
                .Where(x => x.IsActive)
                .Select(s => new ServiceDto
                {
                    Id = s.Id,
                    Name = s.Name,
                    Description = s.Description,
                    DurationMinutes = s.DurationMinutes,
                    Price = s.Price,
                    IsActive = s.IsActive,
                }).ToList()
        });

        return Ok(categoriesDto);
    }
}
