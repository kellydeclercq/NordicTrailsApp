using NordicTrails.Comunity.Contracts;

namespace NordicTrails.Comunity.Domain.Mapping;

public static class ReviewMapper
{
    public static Review AsModel(this ReviewRequestContract review)
    {
        return new Review
        {
            UserDisplayName = review.UserDisplayName,
            Rating = review.Rating,
            Text = review.Text,
            CreatedAt = review.CreatedAt,
        };
    }

    public static ReviewResponseContract? AsContract(this Review model)
    {
        return new ReviewResponseContract()
        {
            Id = model.Id,
            Rating = model.Rating,
            CreatedAt = model.CreatedAt,
            Text = model.Text,
            UserDisplayName = model.UserDisplayName,
        };
    }

}