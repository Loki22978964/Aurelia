using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.DTOs;

public record AppointmentResponseDto
{
    public Guid Id { get; init; }
    public DateTime AppointmentDate { get; init; }
    public DateTime EndTimeUtc { get; init; } 
    public string Status { get; init; } = string.Empty;
    public string? Notes { get; init; } 
    public Guid ServiceId { get; init; }
    public string ServiceName { get; init; } = string.Empty;
    public Guid ClientId { get; init; }
    public string ClientName { get; init; } = string.Empty;
    public Guid MasterId { get; init; }
    public string MasterName { get; init; } = string.Empty;
    public decimal Price { get; init; }
}