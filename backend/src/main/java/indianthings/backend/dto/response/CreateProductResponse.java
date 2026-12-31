package indianthings.backend.dto.response;

public record CreateProductResponse(
        String productName,
        String message,
        String manufacturerName,
        String brandName


) {
    public static CreateProductResponse from(String productName, String message,String manufacturerName,String brandName) {
       return new CreateProductResponse(
               productName,
               message,
               manufacturerName,
               brandName
       );
    }
}
