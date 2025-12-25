package com.java25.springboot4.mongodb.services;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import com.java25.springboot4.mongodb.dto.AddproductDto;
import com.java25.springboot4.mongodb.dto.ProductDto;
import com.java25.springboot4.mongodb.entities.Product;
import com.java25.springboot4.mongodb.repositories.ProductRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.mongodb.core.ReactiveMongoTemplate;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import org.springframework.data.mongodb.core.query.Query;

@Service
public class ProductService {

    private final ReactiveMongoTemplate mongoTemplate;
    private final ProductRepository productRepository;
    private final ModelMapper modelMapper;

    public ProductService(
    		ReactiveMongoTemplate mongoTemplate,
    		ModelMapper modelMapper, 
    		ProductRepository productRepository) {
    	this.mongoTemplate = mongoTemplate;
        this.modelMapper = modelMapper;
        this.productRepository = productRepository;
    }

    // Returns Mono<Long> instead of int to avoid blocking
    public Mono<Long> totalProductRecords() {
        return productRepository.count();
    }

    public Mono<Long> countProductsByKeyword(String keyword) {
        return productRepository.countByDescriptionsRegexIgnoreCase(keyword);
    }

    public Flux<ProductDto> productSearch(String keyword, int page, int perPage) {
        // PageRequest.of(page, size) handles offset internally
        return productRepository.searchProduct(keyword, PageRequest.of(page, perPage))
                .map(product -> modelMapper.map(product, ProductDto.class));
    }    
        
    public Flux<Product> productList(int perpage, int offset) {
        Query query = new Query()
                .skip(offset)   // Equivalent to OFFSET
                .limit(perpage); // Equivalent to LIMIT

        return mongoTemplate.find(query, Product.class);
    }    
    
    public Mono<Product> getProductId(String id) {
   	 	return productRepository.findById(id)
                .switchIfEmpty(Mono.error(new RuntimeException("Product not found with id: " + id)));    	
   }
        
    public Mono<Product> getProductinfo(String descriptions) {
      	return productRepository.findByDescriptions(descriptions)
                .switchIfEmpty(Mono.error(new RuntimeException("Product not found with description : " + descriptions)));    	
    }
    
    public Mono<Boolean> findDescription(String descriptions) {
        return productRepository.existsByDescriptions(descriptions);
    }    
    
    public Mono<Product> addToProduct(AddproductDto productDto) {
        Product product = new Product();        
        modelMapper.map(productDto, product);
                	
        product.setCategory(productDto.getCategory());
        product.setDescriptions(productDto.getDescriptions());
        product.setQty(productDto.getQty());
        product.setUnit(productDto.getUnit());
        product.setCostprice(productDto.getCostprice());
        product.setSellprice(productDto.getSellprice());
        product.setSaleprice(productDto.getSaleprice());
        product.setProductpicture(productDto.getProductpicture());
        product.setAlertstocks(productDto.getAlertstocks());
        product.setCriticalstocks(productDto.getCriticalstocks());
        return productRepository.save(product);
    }        
}
