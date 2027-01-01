package indianthings.backend.controller;

import indianthings.backend.dto.request.CreateProductRequest;
import indianthings.backend.dto.response.CreateProductResponse;
import indianthings.backend.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service){
        this.service =service;
    }



    @PostMapping("/createProduct")
    public ResponseEntity<CreateProductResponse> createProduct (@Valid @RequestBody CreateProductRequest createProductRequest){
        CreateProductResponse response = service.createProduct(createProductRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


}
