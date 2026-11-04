using Aurelia.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Interfaces.Services;

public enum DeleteCategoryResult
{
    Deleted,
    NotFound,
    HasServices
}

public interface IAdminCategoriesService
{
    Task<Guid> CreateCategoryAsync(CreateCategoryRequest request, CancellationToken cancellationToken = default);

    Task<bool> UpdateCategoryAsync(Guid id, UpdateCategoryRequest request, CancellationToken cancellationToken = default);

    Task<DeleteCategoryResult> DeleteCategoryAsync(Guid id, CancellationToken cancellationToken = default);
}
