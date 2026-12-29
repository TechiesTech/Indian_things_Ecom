package indianthings.backend.entity;

import indianthings.backend.enums.KycStatus;
import jakarta.persistence.*;

@Entity
@Table(name="vendors")

public class Vendor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="vendor_id",nullable = false,unique = true,length = 30)
    private String vendorId;
    @Enumerated(EnumType.STRING)
    @Column(name="kyc_status")
    private KycStatus kycStatus;
    @OneToOne
    @JoinColumn(
            name="user_id",
            referencedColumnName ="user_id",
            nullable = false,
            unique = true
    )
    private User user;
    public Vendor() {}
    public Long getId() {
        return id;
    }

    public String getVendorId() {
        return vendorId;
    }

    public void setVendorId(String vendorId) {
        this.vendorId = vendorId;
    }

    public KycStatus getKycStatus() {
        return kycStatus;
    }

    public void setKycStatus(KycStatus kycStatus) {
        this.kycStatus = kycStatus;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}
