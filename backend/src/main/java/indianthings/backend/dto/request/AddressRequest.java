package indianthings.backend.dto.request;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record AddressRequest(

        @NotBlank
        @Size(max = 200)
        String houseFlat,

        @NotBlank
        @Size(max = 200)
        String streetArea,

        @Size(max = 100)
        String landmark,

        @NotBlank
        @Size(max = 100)
        String city,

        @NotBlank
        @Size(max = 100)
        String state,

        @NotBlank
        @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Invalid Indian pincode")
        String pincode
) {
    public String toAddressString() {
        String baseAddress = houseFlat + ", " + streetArea;
        if (landmark != null && !landmark.isBlank()) {
            baseAddress += ", " + landmark;
        }
        return baseAddress + ", " + city + ", " + state + " - " + pincode;
    }
}
