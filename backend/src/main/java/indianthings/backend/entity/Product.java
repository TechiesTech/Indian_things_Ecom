package indianthings.backend.entity;

import indianthings.backend.enums.ProductStatus;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name ="products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "product_id", unique = true, length = 30, nullable = false)
    private String productId;
    @Column(name = "product_name", nullable = false, length = 100)
    private String name;
    @Column(name = "product_description", nullable = false, columnDefinition = "Text")
    private String description;
    @Column(name = "category", nullable = false, length = 50)
    private String category;
    @ManyToOne
    @JoinColumn(
            name = "brand_id",
            referencedColumnName = "brand_id"
    )
    private Brand brand;
    @ManyToOne
    @JoinColumn(
            name = "created_by_vendor_id",
            referencedColumnName = "vendor_id",
            nullable = false
    )
    private Vendor vendor;
    @ManyToOne
    @JoinColumn(
            name = "manufacturer_id",
            referencedColumnName = "manufacturer_id",
            nullable = false
    )
    private Manufacturer manufacturer;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private ProductStatus status;
    @Column(name = "is_gi_tagged", columnDefinition = "BOOLEAN NOT NULL DEFAULT FALSE")
    private Boolean giTagged;
    @Column(name = "state", nullable = true, length = 50)
    private String state;
    @Column(nullable = true, name = "rating", precision = 2, scale = 1)
    private BigDecimal rating;
  public Product() {}
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getProductId() {
        return productId;
    }

    public void setProductId(String productId) {
        this.productId = productId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Brand getBrand() {
        return brand;
    }

    public void setBrand(Brand brand) {
        this.brand = brand;
    }

    public Vendor getVendor() {
        return vendor;
    }

    public void setVendor(Vendor vendor) {
        this.vendor = vendor;
    }

    public Manufacturer getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(Manufacturer manufacturer) {
        this.manufacturer = manufacturer;
    }

    public ProductStatus getStatus() {
        return status;
    }

    public void setStatus(ProductStatus status) {
        this.status = status;
    }

    public Boolean getGiTagged() {
        return giTagged;
    }

    public void setGiTagged(Boolean giTagged) {
        this.giTagged = giTagged;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public BigDecimal getRating() {
        return rating;
    }

    public void setRating(BigDecimal rating) {
        this.rating = rating;
    }
}