package com.java25.springboot4.mongodb.repositories;

import org.springframework.stereotype.Repository;
import com.java25.springboot4.mongodb.entities.User;
import reactor.core.publisher.Mono;

import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.mongodb.repository.ReactiveMongoRepository;

@Repository
public interface UserRepository extends ReactiveMongoRepository<User, String> {

	
	@Query("{ 'email': ?0}")
	Mono<User> findByEmail(String email);
	
	Mono<User> findByUsername(String username);
	Mono<User> findById(String id);

//	@Update("{ '$set' : { 'userpic' : ?1 } }")
//    Mono<Long> updateUserpicById(String id, String userpic);
	
	
    Mono<Boolean> existsByEmail(String email);
    Mono<Boolean> existsByUsername(String username);
	    
}