using NordicTrails.Catalog.Domain.Interfaces;
using NordicTrails.Catalog.Domain.Model;

namespace NordicTrails.Catalog.Domain.Services;

public class UserService: IUserService
{
    public async Task<UserProfile?> GetUserById(string userId)
    {
        throw new NotImplementedException();
    }

    public Task UpgradeToPremiumAsync(string userId)
    {
        throw new NotImplementedException();
    }
}