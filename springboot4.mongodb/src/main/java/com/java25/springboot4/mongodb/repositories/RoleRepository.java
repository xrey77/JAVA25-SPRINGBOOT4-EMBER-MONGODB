package com.java25.springboot4.mongodb.repositories;

import java.util.Optional;
import org.springframework.data.mongodb.repository.ReactiveMongoRepository;
import org.springframework.stereotype.Repository;
import com.java25.springboot4.mongodb.entities.Role;

@Repository
public interface RoleRepository extends ReactiveMongoRepository<Role, String> {
    Optional<Role> findByName(String name);
}
