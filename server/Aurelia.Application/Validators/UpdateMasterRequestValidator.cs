using Aurelia.Application.DTOs;
using FluentValidation;

namespace Aurelia.Application.Validators;

public class UpdateMasterRequestValidator : AbstractValidator<UpdateMasterRequest>
{
    public UpdateMasterRequestValidator()
    {
        RuleFor(x => x.FullName)
            .NotEmpty().WithMessage("Full name is required.")
            .MinimumLength(2).WithMessage("Full name must be at least 2 characters long.")
            .MaximumLength(150).WithMessage("Full name cannot exceed 150 characters.");

        RuleFor(x => x.Title)
            .NotEmpty().WithMessage("Job title is required.")
            .MinimumLength(2).WithMessage("Job title must be at least 2 characters long.")
            .MaximumLength(100).WithMessage("Job title cannot exceed 100 characters.");

        RuleFor(x => x.ServiceIds)
            .NotNull().WithMessage("Service list cannot be null.")
            .Must(x => x != null && x.Any()).WithMessage("At least one service must be assigned.")
            .ForEach(id => id.NotEmpty().WithMessage("Service ID contains an invalid value."));
    }
}