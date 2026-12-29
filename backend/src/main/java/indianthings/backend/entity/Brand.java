package indianthings.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name="brands")
public class Brand {
    @Id
@GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;
    @Column(name="brand_id",nullable = false,unique = true ,length = 30)
    private String brandId;
    @Column(name="brand_name",nullable =false,length = 120)
    private String brandName;
    @Column(name="brand_description",nullable =true,length = 1000)
    private String brandDescription;
    public Brand() {
    }
    public Long getId() {
        return id;
    }

    public String getBrandId() {
        return brandId;
    }

    public void setBrandId(String brandId) {
        this.brandId = brandId;
    }

    public String getBrandName() {
        return brandName;
    }

    public void setBrandName(String brandName) {
        this.brandName = brandName;
    }

    public String getBrandDescription() {
        return brandDescription;
    }

    public void setBrandDescription(String brandDescription) {
        this.brandDescription = brandDescription;
    }
}
