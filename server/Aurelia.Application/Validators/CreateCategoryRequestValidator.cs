using Aurelia.Application.DTOs;
using FluentValidation;

namespace Aurelia.Application.Validators;

public class CreateCategoryRequestValidator : AbstractValidator<CreateCategoryRequest>
{
    public CreateCategoryRequestValidator()
    {
        RuleFor(c => c.Name)
            .NotEmpty().WithMessage("The category name is mandatory.")
            .MaximumLength(100).WithMessage("The category name cannot exceed 100 characters.");

        RuleFor(c => c.Description)
            .MaximumLength(500).WithMessage("The description cannot exceed 500 characters.");
    }
}
