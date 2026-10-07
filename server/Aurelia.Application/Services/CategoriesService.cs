using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Services;

public class CategoriesService : ICategoriesService
{
    private readonly IUnitOfWork _unitOfWork;

    public CategoriesService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<CategoryResponseDto>> GetAllCategories()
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

        return categoriesDto;
    }
}
