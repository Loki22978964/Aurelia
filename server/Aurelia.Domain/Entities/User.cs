using Aurelia.Domain.Enums;

namespace Aurelia.Domain.Entities;

public class User
{
    public Guid Id { get; set; }
    public Master? MasterProfile { get; set; }
    public required string FullName { get; set; }
    public required string Email { get; set; }
    public required string PasswordHash { get; set; }
    public required string Phone {  get; set; }
    public UserRole Role {  get; set; }
    public DateTime CreatedAtUtc {  get; set; }
    public ICollection<Appointment> Appointments { get; set; } = [];
}
