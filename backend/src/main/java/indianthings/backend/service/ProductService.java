package indianthings.backend.service;

import indianthings.backend.dto.request.CreateProductRequest;
import indianthings.backend.dto.response.CreateProductResponse;
import indianthings.backend.entity.Brand;
import indianthings.backend.entity.Manufacturer;
import indianthings.backend.entity.Product;
import indianthings.backend.entity.Vendor;
import indianthings.backend.enums.KycStatus;
import indianthings.backend.enums.ProductStatus;
import indianthings.backend.repository.BrandRepository;
import indianthings.backend.repository.ManufacturerRepository;
import indianthings.backend.repository.ProductRepository;
import indianthings.backend.repository.VendorRepository;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final VendorRepository vendorRepository;
    private final BrandRepository brandRepository;
    private final ManufacturerRepository manufacturerRepository;

    public ProductService(VendorRepository vendorRepository, BrandRepository brandRepository, ManufacturerRepository manufacturerRepository, ProductRepository productRepository) {
        this.vendorRepository = vendorRepository;
        this.brandRepository = brandRepository;
        this.manufacturerRepository = manufacturerRepository;
        this.productRepository = productRepository;
    }

    public CreateProductResponse createProduct(CreateProductRequest request) {
        Vendor vendor = vendorRepository.findByVendorIdAndDeletedAtIsNull(request.vendorId())
                .orElseThrow(() -> new RuntimeException("Vendor Not Found"));
        if (vendor.getKycStatus()!= KycStatus.ACCEPTED) {
            throw new RuntimeException("Kyc Status not accepted");
        }
        Manufacturer manufacturer = manufacturerRepository.findByManufacturerIdAndDeletedAtIsNull(request.manufacturerId())
                .orElseThrow(()->new RuntimeException("Manufacturer not found"));

         Brand brand = brandRepository.findByBrandIdAndDeletedAtIsNull(request.brandId())
                 .orElseThrow(()->new RuntimeException("Brand not found"));

        Product product = new Product();
                 product.setVendor(vendor);
                 product.setCategory(request.category());
                 product.setName(request.name());
                 product.setDescription(request.description());
                 product.setBrand(brand);
                 product.setManufacturer(manufacturer);
                 product.setGiTagged(request.giTagged());
                 product.setState(request.state());
                 product.setProductId(UUID.randomUUID().toString());
                 product.setStatus(ProductStatus.PENDING_APPROVAL);
                Product savedProduct= productRepository.save(product);
        return CreateProductResponse.from(savedProduct.getName(), "successfully created product",savedProduct.getManufacturer().getManufacturerName(), savedProduct.getBrand().getBrandName());

    }

}
