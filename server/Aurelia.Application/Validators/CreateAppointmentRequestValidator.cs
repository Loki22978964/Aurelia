using Aurelia.Application.DTOs;
using FluentValidation;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Validators;

public class CreateAppointmentRequestValidator : AbstractValidator<CreateAppointmentRequest>
{
    public CreateAppointmentRequestValidator()
    {
        RuleFor(a => a.MasterId)
            .NotEmpty().WithMessage("The master ID is mandatory.");

        RuleFor(a => a.ServiceId)
            .NotEmpty().WithMessage("The service identifier is mandatory.");

        RuleFor(a => a.StartTimeUtc)
            .GreaterThan(DateTime.UtcNow.AddMinutes(15))
            .WithMessage("The booking time must be in the future.");

        RuleFor(a => a.Notes)
            .MaximumLength(500).WithMessage("The note cannot exceed 500 characters.");
    }
}
