namespace NordicTrails.Comunity.Persistence.options;

public class CosmosDbSettings
{
 public string ConnectionString { get; set; } = string.Empty;
 public string DatabaseName { get; set; } = string.Empty;
 public string ReviewsContainer { get; set; } = string.Empty;
}