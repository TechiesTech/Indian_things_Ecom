package indianthings.backend.repository;

import indianthings.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    List<User> findAllByDeletedAtIsNull();
    Optional<User> findByIdAndDeletedAtIsNull(Long id);
    Optional<User> findByUserIdAndDeletedAtIsNull(String userId);
    boolean existsByEmailIgnoreCaseAndDeletedAtIsNull(String email);
    boolean existsByMobileNumberAndDeletedAtIsNull(String mobileNumber);
    Optional<User>findByEmailIgnoreCaseAndDeletedAtIsNull(String email);
}
