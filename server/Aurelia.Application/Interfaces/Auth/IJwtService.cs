using Aurelia.Domain.Entities.Records;
using Aurelia.Domain.Enums;

namespace Aurelia.Application.Interfaces.Services;

public interface IJwtService
{
    AuthTokenResult GenerateToken(Guid userId, string name, string email, string phone, UserRole role);
}