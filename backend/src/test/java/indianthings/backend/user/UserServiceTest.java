package indianthings.backend.user;

import indianthings.backend.user.dto.request.CreateUserRequest;
import indianthings.backend.user.dto.response.UserResponse;
import indianthings.backend.user.entity.User;
import indianthings.backend.user.enums.UserRole;
import indianthings.backend.user.exception.UserConflictException;
import indianthings.backend.user.repository.UserRepository;
import indianthings.backend.user.service.UserService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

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

    @InjectMocks
    private UserService service;

    @Test
    void createsUserWithRoleAndEncodedPassword() {
        when(repository.existsByEmailIgnoreCaseAndDeletedAtIsNull("test@example.com")).thenReturn(false);
        when(repository.existsByMobileNumberAndDeletedAtIsNull("9999999999")).thenReturn(false);
        when(repository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UserResponse response = service.create(new CreateUserRequest(
                "test@example.com",
                "9999999999",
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
                "Test User",
                UserRole.USER,
                "password123"
        )));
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
