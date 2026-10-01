using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Aurelia.Application.DTOs;

public record CategoryResponseDto
{
    public Guid Id { get; set; }    
    public required string Name { get; set; }
    public string? Description { get; set; }
    public IReadOnlyCollection<ServiceDto> Services { get; set; } = [];
}
