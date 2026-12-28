package indianthings.backend.user.dto.request;

import indianthings.backend.user.enums.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateUserRequest(
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(max = 35) String mobileNumber,
        @Size(max = 15) String alternateMobileNumber,
        String permanentAddress,
        @NotBlank @Size(max = 50) String username,
        UserRole userRole,
        @NotBlank @Size(min = 8, max = 100) String password
) {
}
