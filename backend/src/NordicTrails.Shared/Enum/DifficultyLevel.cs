using System.Text.Json.Serialization;
namespace NordicTrails.Shared.Enum;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum DifficultyLevel
    {
        Easy = 0,
        Moderate = 1,
        Hard = 2,
        Extreme = 3
    }