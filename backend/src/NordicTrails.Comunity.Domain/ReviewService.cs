using NordicTrails.Comunity.Contracts;
using NordicTrails.Comunity.Domain.Interfaces;
using NordicTrails.Comunity.Domain.Mapping;

namespace NordicTrails.Comunity.Domain;

public class ReviewService(IReviewRepository repo): IReviewService
{
    public async Task<ReviewResponseContract?> AddTrailReviewAsync(ReviewRequestContract review, int trailId)
    {
        var model = review.AsModel();
       
        model.Id = Guid.NewGuid().ToString();
        model.TargetId = "trail-" + trailId;
        
        var result = await repo.AddTrailReviewAsync(model);
        return result?.AsContract();
    }

    public async Task<List<ReviewResponseContract>?> GetAllTrailReviewsByTrailIdAsync(int trailId)
    { 
        var targetId = "trail-" + trailId;
       var result = await repo.GetAllReviewsByTrailIdAsync(targetId);
       return result?.Select(rev => rev.AsContract()!).ToList(); // review zal nooit null zijn, de lijst kan dat wel zijn
    }
} 
