package com.indianthings.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Entity
@Table(name="products")
public class Product {
    private Long id;
    private String productName;
    private String productDescription;
    private BigDecimal productPrice;
    private String category;
    private int ratingCount;

}
