namespace NordicTrails.Catalog.Contracts.user;

public class UserCreateRequestContract
{
    // deze wordt enkel gebruikt vanuit identity server, geen chekcs nodig want er zijn al secrets
    public required string IdentityId { get; set; }
}