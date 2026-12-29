package indianthings.backend.dto.response;


import indianthings.backend.entity.User;
import indianthings.backend.enums.UserRole;

public record BecomeVendorResponse(
        String message ,
        String email,
        UserRole role
) {
    public static BecomeVendorResponse from(User user){
        return new BecomeVendorResponse(
                "Role changed successfully",
                user.getEmail(),
                user.getUserRole()
        );
    }
}
