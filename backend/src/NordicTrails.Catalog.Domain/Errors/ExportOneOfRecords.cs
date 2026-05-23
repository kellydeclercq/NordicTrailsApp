namespace NordicTrails.Catalog.Domain.Errors;

public record GeneratingPdfFailed(string Operation, string Message);
public record FileNotFoundError(string Operation, string Message);
