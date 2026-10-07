using Aurelia.Application.DTOs;
using FluentValidation;

namespace Aurelia.Application.Validators;

public class CreateMasterRequestValidator : AbstractValidator<CreateMasterRequest>
{
    public CreateMasterRequestValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty();

        RuleFor(x => x.Title)
            .NotEmpty()
            .MinimumLength(2)
            .MaximumLength(100);

        RuleFor(x => x.ServiceIds)
            .NotNull()
            .ForEach(id => id.NotEmpty());
    }
}
