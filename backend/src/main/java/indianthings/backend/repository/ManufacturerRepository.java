package indianthings.backend.repository;

import indianthings.backend.entity.Manufacturer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ManufacturerRepository extends JpaRepository<Manufacturer,Long> {
    Optional<Manufacturer>findByManufacturerIdAndDeletedAtIsNull(String Id);
}
