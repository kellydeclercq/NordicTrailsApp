namespace NordicTrails.Catalog.Domain.Errors;


    public record BlobError(string Operation, string Message);
    public record DatabaseError(string Operation, string Message);
