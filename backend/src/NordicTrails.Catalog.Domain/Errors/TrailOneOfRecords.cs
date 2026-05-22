namespace NordicTrails.Catalog.Domain.Errors;


    public record BlobError(string Operation, string Message);
    public record DatabaseError(string Operation, string Message);
    public record TrailNotFoundError(string Operation, string Message);
    public record NothingChangedError(string Operation, string Message);
    public record TrailDeleted(string Operation, string Message);
    public record BlobCleanupFailed(string Operation, string Message);
    public record TrailDeletionFailedError(string Operation, string Message);
    public record CampingspotNotFoundError(string Operation, string Message);
    public record AddCampingspotSucces(string Operation, string Message);
