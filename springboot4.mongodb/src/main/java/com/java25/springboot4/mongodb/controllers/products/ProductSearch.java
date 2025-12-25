package com.java25.springboot4.mongodb.controllers.products;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.java25.springboot4.mongodb.dto.ProductDto;
import com.java25.springboot4.mongodb.services.ProductService;

import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/take")
public class ProductSearch {

	private final ProductService productService;
	
	public ProductSearch(ProductService productService) {
	   this.productService = productService;	
	}
		
	@GetMapping(path="/products/search/{page}/{key}")
    public Mono<ResponseEntity<Map<String, Object>>> productSearch(@PathVariable int page, @PathVariable String key) {
        int perPage = 5;
        // Adjust for 0-based indexing (assuming user sends 1 for page 1)
        int pageIdx = Math.max(0, page - 1); 

        String keyword = key.toLowerCase(); 
        
        return Mono.zip(
            productService.countProductsByKeyword(keyword),
            productService.productSearch(keyword, pageIdx, perPage).collectList()
        ).map(tuple -> {
            Long totalRecords = tuple.getT1();
            List<ProductDto> products = tuple.getT2();

            if (products.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "No record(s) found."));
            }

            int totalPages = (int) Math.ceil((double) totalRecords / perPage);

            Map<String, Object> response = new HashMap<>();
            response.put("totalrecords", totalRecords);
            response.put("totpage", totalPages);
            response.put("page", page);
            response.put("products", products);

            return ResponseEntity.ok(response);
        });
    }		
}