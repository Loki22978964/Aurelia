using Aurelia.Domain.Enums;

namespace Aurelia.Domain.Entities;

public class Appointment
{
    public Guid Id { get; set; }

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public Guid ServiceId { get; set; }
    public Service Service { get; set; } = null!;

    public Guid MasterId { get; set; }
    public Master Master { get; set; } = null!;

    public DateTime DateTimeUtc {  get; set; }
    public DateTime EndTimeUtc { get; set; }
    public decimal TotalPrice {  get; set; }
    public AppointmentStatus Status {  get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAtUtc { get; set; }
}