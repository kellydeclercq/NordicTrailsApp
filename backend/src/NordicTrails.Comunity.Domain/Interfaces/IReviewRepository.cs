namespace NordicTrails.Comunity.Domain.Interfaces;

public interface IReviewRepository
{
    Task<Review?> AddTrailReviewAsync(Review model);
    Task<List<Review>?> GetAllReviewsByTrailIdAsync(string targetId);
}