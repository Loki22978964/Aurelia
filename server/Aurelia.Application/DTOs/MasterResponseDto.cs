namespace Aurelia.Application.DTOs;

public record MasterResponseDto
{
    public Guid Id { get; set; }
    public required string FullName { get; set; }
    public required string Title { get; set; }
    public bool IsActive { get; set; }
    public IReadOnlyCollection<string> Services { get; set; } = [];
}
