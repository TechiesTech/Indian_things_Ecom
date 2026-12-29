package indianthings.backend.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record BecomeVendorRequest(
        @NotBlank
        @Size(max=254)
        @Email
        String email,
        @NotBlank
        @Size(max=72)
        String password
) {
}
