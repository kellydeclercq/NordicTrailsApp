namespace NordicTrails.Catalog.Domain.Errors;

public record UserNotFoundError(string Operation, string Message);
public record TrailRemoved (string Operation, string Message);
public record TrailSaved (string Operation, string Message);