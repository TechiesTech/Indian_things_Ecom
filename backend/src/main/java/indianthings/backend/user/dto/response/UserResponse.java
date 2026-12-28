package indianthings.backend.user.dto.response;

import indianthings.backend.user.enums.UserRole;
import indianthings.backend.user.entity.User;

import java.time.Instant;

public record UserResponse(
        Long id,
        String userId,
        String email,
        String mobileNumber,
        String alternateMobileNumber,
        String permanentAddress,
        String username,
        UserRole userRole,
        Instant createdAt,
        Instant updatedAt,
        Instant deletedAt
) {
    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getUserId(),
                user.getEmail(),
                user.getMobileNumber(),
                user.getAlternateMobileNumber(),
                user.getPermanentAddress(),
                user.getUsername(),
                user.getUserRole(),
                user.getCreatedAt(),
                user.getUpdatedAt(),
                user.getDeletedAt()
        );
    }
}
