using Aurelia.Application.DTOs;
using FluentValidation;

namespace Aurelia.Application.Validators;

public class CreateMasterRequestValidator : AbstractValidator<CreateMasterRequest>
{
    public CreateMasterRequestValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty().WithMessage("User ID is required.");

        RuleFor(x => x.Title)
            .NotEmpty().WithMessage("Job title is required.")
            .MinimumLength(2).WithMessage("Job title must be at least 2 characters long.")
            .MaximumLength(100).WithMessage("Job title cannot exceed 100 characters.");

        RuleFor(x => x.ServiceIds)
            .NotNull().WithMessage("Service list cannot be null.")
            .Must(x => x != null && x.Any()).WithMessage("At least one service must be specified.")
            .ForEach(id => id.NotEmpty().WithMessage("Service ID cannot be empty."));
    }
}
