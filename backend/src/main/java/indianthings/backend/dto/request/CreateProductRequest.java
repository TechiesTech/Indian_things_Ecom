package indianthings.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateProductRequest(


        @NotBlank(message = "Product name is required")
        @Size(min = 3, max = 100)
        String name,

        @NotBlank(message = "Product description is required")
        @Size(min = 10, max = 5000)
        String description,

        @NotBlank(message = "Category is required")
        @Size(max = 50)
        String category,

        @Size(max = 30)
        String brandId,

        @NotBlank(message = "Manufacturer ID is required")
        @Size(max = 30)
        String manufacturerId,

        boolean giTagged,

        @Size(max = 50)
        String state,

        @NotBlank
        String vendorId

) {
}