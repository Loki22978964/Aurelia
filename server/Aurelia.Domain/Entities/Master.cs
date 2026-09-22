namespace Aurelia.Domain.Entities;

public class Master
{
    public Guid Id { get; set; }
    public required string FullName { get; set; }
    public ICollection<MasterService> MasterServices { get; set; } = [];
    public required string Title {  get; set; }
    public bool IsActive { get; set; }
}