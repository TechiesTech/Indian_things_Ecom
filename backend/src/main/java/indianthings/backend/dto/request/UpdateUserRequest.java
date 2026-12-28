package indianthings.backend.dto.request;

import jakarta.validation.constraints.Size;
import jakarta.validation.Valid;

public record UpdateUserRequest(

        @Size(max = 15)
        String alternateMobileNumber,

        @Valid
        AddressRequest currentAddress,

        AddressRequest permanentAddress,

        @Size(max = 50)
        String username,

        @Size(min = 8, max = 100)
        String password
) {}
