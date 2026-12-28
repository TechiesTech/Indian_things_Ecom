package indianthings.backend.mapper;

import indianthings.backend.dto.request.CreateUserRequest;
import indianthings.backend.entity.User;
import indianthings.backend.enums.UserRole;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class UserMapper {
    private final PasswordEncoder passwordEncoder;
    public UserMapper(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }
    public User mapToEntity (CreateUserRequest request) {
        User user = new User();
        user.setUserId(UUID.randomUUID().toString().replace("-", "").substring(0, 30));
        user.setEmail(request.email());
        user.setMobileNumber(request.mobileNumber());
        user.setAlternateMobileNumber(request.alternateMobileNumber());
        user.setPermanentAddress(request.permanentAddress().toAddressString());
        if (request.currentAddress() != null) {
            user.setCurrentAddress(request.currentAddress().toAddressString());
        }
        user.setUsername(request.username());
        user.setUserRole(request.userRole() == null ? UserRole.USER : request.userRole());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setDeletedAt(null);

        return user;
    }
}
