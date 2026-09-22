namespace Aurelia.Application.DTOs;

public record CreateMasterRequest
{
    public required string FullName {  get; set; }
    public required string Title { get; set; }
    public IReadOnlyCollection<Guid> ServiceIds { get; set; } = [];
}
