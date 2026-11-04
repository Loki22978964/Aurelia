using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Services;

public class AdminCategoriesService : IAdminCategoriesService
{
    private readonly IUnitOfWork _unitOfWork;

    public AdminCategoriesService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> CreateCategoryAsync(CreateCategoryRequest request, CancellationToken cancellationToken = default)
    {
        var category = new ServiceCategory
        {
            Id = Guid.NewGuid(),
            Name = request.Name.Trim(),
            Description = request.Description?.Trim() ?? string.Empty
        };

        await _unitOfWork.Categories.AddAsync(category, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return category.Id;
    }

    public async Task<bool> UpdateCategoryAsync(Guid id, UpdateCategoryRequest request, CancellationToken cancellationToken = default)
    {
        var category = await _unitOfWork.Categories.GetByIdAsync(id, cancellationToken);

        if (category is null) return false;

        category.Name = request.Name.Trim();
        category.Description = request.Description?.Trim() ?? string.Empty;

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return true;
    }

    public async Task<DeleteCategoryResult> DeleteCategoryAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var category = await _unitOfWork.Categories.GetByIdAsync(id, cancellationToken);

        if (category is null) return DeleteCategoryResult.NotFound;

        // Services reference the category through a foreign key (inactive ones too),
        // so deleting a non-empty category would fail at the database level.
        if (await _unitOfWork.Categories.HasServicesAsync(id, cancellationToken))
            return DeleteCategoryResult.HasServices;

        _unitOfWork.Categories.Remove(category);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return DeleteCategoryResult.Deleted;
    }
}
