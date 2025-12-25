package com.java25.springboot4.mongodb.repositories;


import org.springframework.data.mongodb.repository.CountQuery;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.mongodb.repository.ReactiveMongoRepository;
import org.springframework.stereotype.Repository;
import com.java25.springboot4.mongodb.entities.Product;
import org.springframework.data.domain.Pageable;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Repository
public interface ProductRepository extends ReactiveMongoRepository<Product, String> {

    // Search with keyword and manual pagination (skip and limit)
    @Query(value = "{ 'descriptions': { '$regex': ?0, '$options': 'i' } }")
    Flux<Product> searchProduct(String keyword, Pageable pageable);
    
    // Count products matching keyword
    @CountQuery("{ 'descriptions': { '$regex': ?0, '$options': 'i' } }")    
    Mono<Long> countByDescriptionsRegexIgnoreCase(String keyword);
    
    // Find all products with pagination
    @Query(value = "{}")
    Flux<Product> findProducts(Pageable pageable);            
    
	Mono<Product> findByDescriptions(String descriptions);
	
	Mono<Boolean> existsByDescriptions(String descriptions);

}
