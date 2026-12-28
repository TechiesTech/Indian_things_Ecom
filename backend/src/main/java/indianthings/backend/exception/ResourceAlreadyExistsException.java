package indianthings.backend.exception;

public class ResourceAlreadyExistsException extends RuntimeException {
    public ResourceAlreadyExistsException(String message, Long id) {
        super(message + id);
    }
}
