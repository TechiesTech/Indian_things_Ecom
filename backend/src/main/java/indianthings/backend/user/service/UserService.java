package indianthings.backend.user.service;

import indianthings.backend.user.enums.UserRole;
import indianthings.backend.user.dto.request.CreateUserRequest;
import indianthings.backend.user.dto.request.UpdateUserRequest;
import indianthings.backend.user.dto.response.UserResponse;
import indianthings.backend.user.entity.User;
import indianthings.backend.user.exception.UserConflictException;
import indianthings.backend.user.exception.UserNotFoundException;
import indianthings.backend.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class UserService {

    private final UserRepository repository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public UserResponse create(CreateUserRequest request) {
        if (repository.existsByEmailIgnoreCaseAndDeletedAtIsNull(request.email())) {
            throw new UserConflictException("Email is already in use");
        }
        if (repository.existsByMobileNumberAndDeletedAtIsNull(request.mobileNumber())) {
            throw new UserConflictException("Mobile number is already in use");
        }

        User user = new User();
        user.setUserId(UUID.randomUUID().toString().replace("-", "").substring(0, 30));
        user.setEmail(request.email());
        user.setMobileNumber(request.mobileNumber());
        user.setAlternateMobileNumber(request.alternateMobileNumber());
        user.setPermanentAddress(request.permanentAddress());
        user.setUsername(request.username());
        user.setUserRole(request.userRole() == null ? UserRole.USER : request.userRole());
        user.setPasswordHash(passwordEncoder.encode(request.password()));

        return UserResponse.from(repository.save(user));
    }

    @Transactional(readOnly = true)
    public List<UserResponse> findAll() {
        return repository.findAllByDeletedAtIsNull()
                .stream()
                .map(UserResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public UserResponse findById(Long id) {
        return UserResponse.from(getActiveUser(id));
    }

    @Transactional
    public UserResponse update(Long id, UpdateUserRequest request) {
        User user = getActiveUser(id);

        if (request.email() != null && !request.email().equalsIgnoreCase(user.getEmail())
                && repository.existsByEmailIgnoreCaseAndDeletedAtIsNull(request.email())) {
            throw new UserConflictException("Email is already in use");
        }
        if (request.mobileNumber() != null && !request.mobileNumber().equals(user.getMobileNumber())
                && repository.existsByMobileNumberAndDeletedAtIsNull(request.mobileNumber())) {
            throw new UserConflictException("Mobile number is already in use");
        }

        if (request.email() != null) user.setEmail(request.email());
        if (request.mobileNumber() != null) user.setMobileNumber(request.mobileNumber());
        if (request.alternateMobileNumber() != null) user.setAlternateMobileNumber(request.alternateMobileNumber());
        if (request.permanentAddress() != null) user.setPermanentAddress(request.permanentAddress());
        if (request.username() != null) user.setUsername(request.username());
        if (request.userRole() != null) user.setUserRole(request.userRole());
        if (request.password() != null) user.setPasswordHash(passwordEncoder.encode(request.password()));

        return UserResponse.from(repository.save(user));
    }

    @Transactional
    public void softDelete(Long id) {
        User user = getActiveUser(id);
        user.setDeletedAt(Instant.now());
        repository.save(user);
    }

    @Transactional
    public UserResponse restore(Long id) {
        User user = repository.findById(id)
                .orElseThrow(() -> new UserNotFoundException(id));
        if (user.getDeletedAt() == null) {
            throw new UserConflictException("User is not deleted");
        }
        user.setDeletedAt(null);
        return UserResponse.from(repository.save(user));
    }

    private User getActiveUser(Long id) {
        return repository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new UserNotFoundException(id));
    }
}
