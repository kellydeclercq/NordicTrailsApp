using NordicTrails.Comunity.Contracts;

namespace NordicTrails.Comunity.Domain.Interfaces;

public interface IReviewService
{
    Task<ReviewResponseContract?> AddTrailReviewAsync(ReviewRequestContract review, int trailId);

    Task<List<ReviewResponseContract>?> GetAllTrailReviewsByTrailIdAsync(int trailId);
}