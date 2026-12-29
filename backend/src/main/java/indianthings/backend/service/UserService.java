package indianthings.backend.service;

import indianthings.backend.dto.request.BecomeVendorRequest;
import indianthings.backend.enums.UserRole;
import indianthings.backend.dto.request.CreateUserRequest;
import indianthings.backend.dto.request.UpdateUserRequest;
import indianthings.backend.dto.response.UserResponse;
import indianthings.backend.entity.User;
import indianthings.backend.exception.*;
import indianthings.backend.mapper.UserMapper;
import indianthings.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper mapper;

    public UserService(UserRepository repository, PasswordEncoder passwordEncoder, UserMapper mapper) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.mapper = mapper;
    }

    @Transactional
    public UserResponse findByEmail(BecomeVendorRequest request){
        User user = repository.findByEmailIgnoreCaseAndDeletedAtIsNull(request.email()).get();
        if(user == null){
            throw new ResourceNotFoundException("User not found",user.getId());
        }
        if (passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            if(user.getUserRole().equals(UserRole.USER)) user.setUserRole(UserRole.VENDOR);
        }
        return UserResponse.from(repository.save(user));
    }
    @Transactional
    public UserResponse create(CreateUserRequest request) {
        if (repository.existsByEmailIgnoreCaseAndDeletedAtIsNull(request.email())) {
            throw new UserConflictException("Email is already in use");
        }
        if (repository.existsByMobileNumberAndDeletedAtIsNull(request.mobileNumber())) {
            throw new UserConflictException("Mobile number is already in use");
        }
        return UserResponse.from(repository.save(mapper.mapToEntity(request)));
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

        if (request.password() != null ) {
            if (passwordEncoder.matches(request.password(), user.getPasswordHash())) {
                if (request.alternateMobileNumber() != null) user.setAlternateMobileNumber(request.alternateMobileNumber());
                if (request.permanentAddress() != null) user.setPermanentAddress(request.permanentAddress().toAddressString());
                if (request.currentAddress() != null) user.setCurrentAddress(request.currentAddress().toAddressString());
                if (request.username() != null) user.setUsername(request.username());
            } else throw new InvalidCredentialsException("Invalid password");
        } else throw new InvalidRequestException("Password not provided");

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
                .orElseThrow(() -> new ResourceNotFoundException("User Not Found", id));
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
