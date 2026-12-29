package indianthings.backend.dto.request;

import indianthings.backend.enums.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.Valid;

public record CreateUserRequest(

        @NotBlank
        @Email
        @Size(max = 254)
        String email,

        @NotBlank
        @Size(max = 35)
        String mobileNumber,

        @Size(max = 15)
        String alternateMobileNumber,

        @Valid
        AddressRequest currentAddress,

        AddressRequest permanentAddress,

        @NotBlank
        @Size(max = 50)
        String username,

        UserRole userRole,

        @NotBlank
        @Size(min = 8, max = 100)
        String password
) {}
