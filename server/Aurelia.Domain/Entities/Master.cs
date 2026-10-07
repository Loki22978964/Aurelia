namespace Aurelia.Domain.Entities;

public class Master
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public ICollection<MasterService> MasterServices { get; set; } = [];
    public required string Title {  get; set; }
    public bool IsActive { get; set; }
}