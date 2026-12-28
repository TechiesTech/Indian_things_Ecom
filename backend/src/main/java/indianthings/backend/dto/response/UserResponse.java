package indianthings.backend.dto.response;

import indianthings.backend.enums.UserRole;
import indianthings.backend.entity.User;

import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneId;

public record UserResponse(
        Long id,
        String userId,
        String email,
        String mobileNumber,
        String alternateMobileNumber,
        String permanentAddress,
        String currentAddress,
        String username,
        UserRole userRole,
        OffsetDateTime createdAt,
        OffsetDateTime updatedAt,
        OffsetDateTime deletedAt
) {
    private static final ZoneId IST = ZoneId.of("Asia/Kolkata");

    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getUserId(),
                user.getEmail(),
                user.getMobileNumber(),
                user.getAlternateMobileNumber(),
                user.getPermanentAddress(),
                user.getCurrentAddress(),
                user.getUsername(),
                user.getUserRole(),
                toIst(user.getCreatedAt()),
                toIst(user.getUpdatedAt()),
                toIst(user.getDeletedAt())
        );
    }

    private static OffsetDateTime toIst(Instant instant) {
        return instant == null ? null : instant.atZone(IST).toOffsetDateTime();
    }
}
