package indianthings.backend.service;

import indianthings.backend.dto.request.CreateProductRequest;
import indianthings.backend.dto.response.CreateProductResponse;
import indianthings.backend.entity.Brand;
import indianthings.backend.entity.Manufacturer;
import indianthings.backend.entity.Product;
import indianthings.backend.entity.Vendor;
import indianthings.backend.enums.KycStatus;
import indianthings.backend.enums.ProductStatus;
import indianthings.backend.exception.KycNotApprovedException;
import indianthings.backend.exception.ResourceNotFoundException;
import indianthings.backend.mapper.ProductMapper;
import indianthings.backend.repository.BrandRepository;
import indianthings.backend.repository.ManufacturerRepository;
import indianthings.backend.repository.ProductRepository;
import indianthings.backend.repository.VendorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;


@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final VendorRepository vendorRepository;
    private final BrandRepository brandRepository;
    private final ManufacturerRepository manufacturerRepository;
    private final ProductMapper productMapper;

    public ProductService(VendorRepository vendorRepository, BrandRepository brandRepository, ManufacturerRepository manufacturerRepository, ProductRepository productRepository,ProductMapper productMapper) {
        this.vendorRepository = vendorRepository;
        this.brandRepository = brandRepository;
        this.manufacturerRepository = manufacturerRepository;
        this.productRepository = productRepository;
        this.productMapper =productMapper;
    }
    @Transactional
    public CreateProductResponse createProduct(CreateProductRequest request) {
        Vendor vendor = vendorRepository.findByVendorIdAndDeletedAtIsNull(request.vendorId())
                .orElseThrow(() -> new ResourceNotFoundException("Vendor Not Found"));
        if (vendor.getKycStatus()!= KycStatus.ACCEPTED) {
            throw new KycNotApprovedException("Kyc Status not accepted");
        }
        Manufacturer manufacturer = manufacturerRepository.findByManufacturerIdAndDeletedAtIsNull(request.manufacturerId())
                .orElseThrow(()->new ResourceNotFoundException("Manufacturer not found"));

         Brand brand = brandRepository.findByBrandIdAndDeletedAtIsNull(request.brandId())
                 .orElseThrow(()->new ResourceNotFoundException("Brand not found"));
        Product product= productMapper.mapTOEntity(request,vendor,manufacturer,brand);
                     product.setStatus(ProductStatus.PENDING_APPROVAL);
                     product.setProductId(UUID.randomUUID().toString());
                Product savedProduct= productRepository.save(product);

        return CreateProductResponse.from(savedProduct.getName(), "successfully created product",savedProduct.getManufacturer().getManufacturerName(), savedProduct.getBrand().getBrandName());

    }

}
