using Aurelia.Application.DTOs;

namespace Aurelia.Application.Interfaces.Services;

public interface IAuthService
{
    Task<AuthResponse?> RegisterAsync(RegisterRequest request);
    Task<AuthResponse?> LoginAsync(LoginRequest request);
}
