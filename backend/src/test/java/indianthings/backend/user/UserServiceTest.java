package indianthings.backend.user;

import indianthings.backend.dto.request.CreateUserRequest;
import indianthings.backend.dto.request.UpdateUserRequest;
import indianthings.backend.dto.response.UserResponse;
import indianthings.backend.entity.User;
import indianthings.backend.enums.UserRole;
import indianthings.backend.exception.UserConflictException;
import indianthings.backend.exception.InvalidCredentialsException;
import indianthings.backend.mapper.UserMapper;
import indianthings.backend.repository.UserRepository;
import indianthings.backend.service.UserService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository repository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private UserMapper mapper;

    @InjectMocks
    private UserService service;

    @Test
    void createsUserWithRoleAndEncodedPassword() {
        when(repository.existsByEmailIgnoreCaseAndDeletedAtIsNull("test@example.com")).thenReturn(false);
        when(repository.existsByMobileNumberAndDeletedAtIsNull("9999999999")).thenReturn(false);
        User mappedUser = new User();
        mappedUser.setUserId("test-user-id");
        mappedUser.setEmail("test@example.com");
        mappedUser.setMobileNumber("9999999999");
        mappedUser.setUsername("Test User");
        mappedUser.setUserRole(UserRole.USER);
        when(mapper.mapToEntity(any(CreateUserRequest.class))).thenReturn(mappedUser);
        when(repository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UserResponse response = service.create(new CreateUserRequest(
                "test@example.com",
                "9999999999",
                null,
                null,
                null,
                "Test User",
                null,
                "password123"
        ));

        assertNotNull(response.userId());
        assertEquals(UserRole.USER, response.userRole());
        verify(repository).save(any(User.class));
    }

    @Test
    void rejectsDuplicateEmail() {
        when(repository.existsByEmailIgnoreCaseAndDeletedAtIsNull("test@example.com")).thenReturn(true);

        assertThrows(UserConflictException.class, () -> service.create(new CreateUserRequest(
                "test@example.com",
                "9999999999",
                null,
                null,
                null,
                "Test User",
                UserRole.USER,
                "password123"
        )));
    }

    @Test
    void rejectsUpdateWithIncorrectPassword() {
        User user = new User();
        user.setEmail("test@example.com");
        user.setMobileNumber("9999999999");
        user.setUsername("Test User");
        user.setPasswordHash("encoded");
        when(repository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrong-password", "encoded")).thenReturn(false);

        assertThrows(InvalidCredentialsException.class, () -> service.update(1L,
                new UpdateUserRequest("8888888888", null, null, "New Name", "wrong-password")));
    }

    @Test
    void softDeletesUser() {
        User user = new User();
        user.setEmail("test@example.com");
        user.setMobileNumber("9999999999");
        user.setUsername("Test User");
        user.setUserRole(UserRole.USER);
        user.setPasswordHash("encoded");
        when(repository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(user));
        when(repository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        service.softDelete(1L);

        assertNotNull(user.getDeletedAt());
        verify(repository).save(user);
    }
}
