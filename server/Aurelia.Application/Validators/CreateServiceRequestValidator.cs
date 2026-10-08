using Aurelia.Application.DTOs;
using FluentValidation;

namespace Aurelia.Application.Validators;

public class CreateServiceRequestValidator : AbstractValidator<CreateServiceRequest>
{
    public CreateServiceRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(150);

        RuleFor(x => x.CategoryId)
            .NotEmpty();

        RuleFor(x => x.Description)
            .MaximumLength(1000);

        RuleFor(x => x.DurationMinutes)
            .GreaterThan(0)
            .LessThanOrEqualTo(480)
            .Must( d => d % 30 == 0)
            .WithMessage("Duration must be a multiple of 30 minutes.");

        RuleFor(x => x.Price)
            .GreaterThan(0);
    }
}
