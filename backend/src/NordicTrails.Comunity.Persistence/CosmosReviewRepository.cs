using System.Net;
using Microsoft.Azure.Cosmos;
using Microsoft.Extensions.Options;
using NordicTrails.Comunity.Domain;
using NordicTrails.Comunity.Domain.Interfaces;
using NordicTrails.Comunity.Persistence.options;

namespace NordicTrails.Comunity.Persistence;

public class CosmosReviewRepository(IOptions<CosmosDbOptions> options): IReviewRepository
{
    private Container GetCosmosContainer() 
    {
        var client = new CosmosClient(options.Value.ConnectionString);
        var database = client.GetDatabase(options.Value.DatabaseName);
        var container = database.GetContainer(options.Value.ReviewsContainer);

        if (container is null)
        {
            throw new Exception("Could not obtain cosmos container.");
        }

        return container;
    }


    public async Task<Review?> AddTrailReviewAsync(Review model)
    {
        var container = GetCosmosContainer();
        var result =  await container.CreateItemAsync(model);
        return result;

    }

    public async Task<List<Review>?> GetAllReviewsByTrailIdAsync(string targetId)
    {
        try
        {
            var container = GetCosmosContainer();
        
            var query = new QueryDefinition("SELECT * FROM c WHERE c.targetId = @targetId")
                .WithParameter("@targetId", targetId);
        
            var requestOptions = new QueryRequestOptions
            {
                PartitionKey = new PartitionKey(targetId)
            };
        
            //iterator aanmaken
            using var iterator = container.GetItemQueryIterator<Review>(query, requestOptions: requestOptions);

            var results = new List<Review>();

            // Haal data op
            while (iterator.HasMoreResults)
            {
                var response = await iterator.ReadNextAsync();
                results.AddRange(response.Resource);
            }

            return results;
        }
        catch (CosmosException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
        {
            throw; // configuratieprobleem, altijd laten bubbelen
        }
        catch (OperationCanceledException)
        {
            Console.WriteLine($"Cosmos query timed out for targetId {targetId}");
            return null;
        }
      
    }
}