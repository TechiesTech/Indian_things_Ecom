package indianthings.backend.user.repository;

import indianthings.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    List<User> findAllByDeletedAtIsNull();
    Optional<User> findByIdAndDeletedAtIsNull(Long id);
    Optional<User> findByUserIdAndDeletedAtIsNull(String userId);
    boolean existsByEmailIgnoreCaseAndDeletedAtIsNull(String email);
    boolean existsByMobileNumberAndDeletedAtIsNull(String mobileNumber);
}
