package indianthings.backend.mapper;

import indianthings.backend.dto.request.CreateProductRequest;
import indianthings.backend.entity.Brand;
import indianthings.backend.entity.Manufacturer;
import indianthings.backend.entity.Product;
import indianthings.backend.entity.Vendor;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public  Product mapTOEntity (CreateProductRequest request,Vendor vendor, Manufacturer manufacturer,Brand brand) {
        Product product = new Product();
        product.setVendor(vendor);
        product.setCategory(request.category());
        product.setName(request.name());
        product.setDescription(request.description());
        product.setBrand(brand);
        product.setManufacturer(manufacturer);
        product.setGiTagged(request.giTagged());
        product.setState(request.state());
        return product;
    }
}
