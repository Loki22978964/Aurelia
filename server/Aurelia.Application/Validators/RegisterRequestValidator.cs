using Aurelia.Application.DTOs;
using FluentValidation;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Validators;

public class RegisterRequestValidator : AbstractValidator<RegisterRequest>
{
    public RegisterRequestValidator()
    {
        RuleFor(r => r.FullName)
            .NotEmpty().WithMessage("Full name is required.")
            .MaximumLength(180).WithMessage("Full name cannot exceed 180 characters.");

        RuleFor(r => r.Email)
            .NotEmpty().WithMessage("Email is required.")
            .EmailAddress().WithMessage("Please enter a valid email address.");

        RuleFor(r => r.Phone)
            .NotEmpty().WithMessage("Phone number is required.");

        RuleFor(r => r.Password)
            .NotEmpty().WithMessage("Password is required.")
            .MinimumLength(8).WithMessage("Password must be at least 8 characters long.");

        RuleFor(r => r.ConfirmPassword)
            .NotEmpty().WithMessage("Password confirmation is required.")
            .Equal(r => r.Password).WithMessage("Passwords do not match.");
    }
}
