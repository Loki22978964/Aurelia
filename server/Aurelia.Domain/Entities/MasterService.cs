namespace Aurelia.Domain.Entities;

public class MasterService
{
    public Guid MasterId {  get; set; }
    public Master Master { get; set; } = null!;

    public Guid ServiceId { get; set; }
    public Service Service { get; set; } = null!;
}