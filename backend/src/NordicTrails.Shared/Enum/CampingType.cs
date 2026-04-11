using System.Text.Json.Serialization;
namespace NordicTrails.Shared.Enum;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum CampingType
{
    Tent = 0,
    Camper = 1,
    Both = 2
}
