package indianthings.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name="manufacturers")
public class Manufacturer {
@Id
@GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
  @Column(name="manufacturer_id",nullable = false,unique = true ,length = 30)
    private String manufacturerId;
  @Column(name="manufacturer_name",nullable = false,columnDefinition = "Text")
    private String manufacturerName;
    public Manufacturer() {
    }

    public Long getId() {
        return id;
    }

    public String getManufacturerId() {
        return manufacturerId;
    }

    public void setManufacturerId(String manufacturerId) {
        this.manufacturerId = manufacturerId;
    }

    public String getManufacturerName() {
        return manufacturerName;
    }

    public void setManufacturerName(String manufacturerName) {
        this.manufacturerName = manufacturerName;
    }
}
