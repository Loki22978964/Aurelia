namespace Aurelia.Domain.Entities;

public class Service
{
    public Guid Id { get; set; }
    public required string Name { get; set; }
    public Guid CategoryId {  get; set; }
    public ICollection<MasterService> MasterServices { get; set; } = [];
    public ServiceCategory Category { get; set; } = null!;
    public string? Description { get; set; }
    public int DurationMinutes { get; set; }
    public decimal Price { get; set; }
    public bool IsActive { get; set; }
}