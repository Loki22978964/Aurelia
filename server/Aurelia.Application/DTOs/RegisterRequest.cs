using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.DTOs;

public record RegisterRequest(
    string Email,
    string Password,
    string ConfirmPassword,
    string FullName,
    string Phone
    );
