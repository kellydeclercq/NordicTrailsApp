namespace NordicTrails.Catalog.Domain.Errors;


    public record BlobError(string Operation, string Message);
    public record DatabaseError(string Operation, string Message);
    public record TrailNotFoundError(string Operation, string Message);
    public record NothingChangedError(string Operation, string Message);
