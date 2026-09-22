namespace Aurelia.Application.DTOs;

public record UpdateMasterRequest
{
    public required string FullName {  get; set; }
    public required string Title { get; set; }
    public IReadOnlyCollection<Guid> ServiceIds { get; set; } = [];
}
