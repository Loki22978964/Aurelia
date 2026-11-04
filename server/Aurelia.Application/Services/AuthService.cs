using Aurelia.Application.DTOs;
using Aurelia.Application.Interfaces.Auth;
using Aurelia.Application.Interfaces.Repositories;
using Aurelia.Application.Interfaces.Services;
using Aurelia.Domain.Entities;
using Aurelia.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.Services;

public class AuthService : IAuthService
{
    private IUnitOfWork _unitOfWork;
    private IPasswordHasher _passwordHasher;
    private IJwtService _jwtService;

    public AuthService(IUnitOfWork unitOfWork, IPasswordHasher passwordHasher, IJwtService jwtService) 
    {
        _unitOfWork = unitOfWork;
        _passwordHasher = passwordHasher;
        _jwtService = jwtService;
    }
    public async Task<AuthResponse?> LoginAsync(LoginRequest request)
    {
        var user = await _unitOfWork.Users.GetByEmailAsync(request.Email);

        if (user is null) return null;

        if(_passwordHasher.VerifyPassword(request.Password, user.PasswordHash))
        {
            var tokenResult = _jwtService.GenerateToken(user.Id, user.FullName, user.Email, user.Phone, user.Role);

            return new AuthResponse(
                tokenResult.Token,
                tokenResult.Expiration,
                user.Id,
                user.Email,
                user.Role.ToString()
            );
        }

        return null;
    }

    public async Task<AuthResponse?> RegisterAsync(RegisterRequest request)
    {
        if (await _unitOfWork.Users.IsEmailUniqueAsync(request.Email))
        {
            var passwordHash = _passwordHasher.Hash(request.Password);

            var user = new User
            {
                Id = Guid.NewGuid(),
                FullName = request.FullName,
                Email = request.Email,
                PasswordHash = passwordHash,
                Phone = request.Phone,
                Role = UserRole.Client,
                CreatedAtUtc = DateTime.UtcNow,
            };

            await _unitOfWork.Users.AddAsync(user);
            await _unitOfWork.SaveChangesAsync();

            var tokenResult = _jwtService.GenerateToken(user.Id,user.FullName, user.Email, user.Phone, user.Role);

            return new AuthResponse(
                tokenResult.Token,
                tokenResult.Expiration,
                user.Id,
                user.Email,
                user.Role.ToString()
            );
        }

        return null;
    }
}
