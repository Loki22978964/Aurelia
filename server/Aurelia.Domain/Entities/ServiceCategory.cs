namespace Aurelia.Domain.Entities;

public class ServiceCategory
{
    public Guid Id { get; set; }
    public required string Name { get; set; }
    public string? Description { get; set; }
    public ICollection<Service> Services { get; set; } = [];
}