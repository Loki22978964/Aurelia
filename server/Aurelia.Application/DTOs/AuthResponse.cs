using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.DTOs;

public record AuthResponse(
    string Token,
    DateTime Expiration,
    Guid UserId,
    string Email,
    string Role
);
