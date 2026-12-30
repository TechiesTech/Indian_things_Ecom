package indianthings.backend.dto.response;

import indianthings.backend.dto.request.CreateProductRequest;
import indianthings.backend.entity.Product;
import indianthings.backend.entity.User;

public record CreateProductResponse(
        String productId,
        String productName,
        String message


) {
    public static CreateProductResponse from(String productId, String productName, String message) {
       return new CreateProductResponse(
               productId,
               productName,
               message
       );
    }
}
