package com.java25.springboot4.mongodb.services;

import org.jspecify.annotations.Nullable;
import org.springframework.context.annotation.Primary;
import org.springframework.security.core.userdetails.ReactiveUserDetailsPasswordService;
import org.springframework.security.core.userdetails.ReactiveUserDetailsService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.java25.springboot4.mongodb.entities.User;
import com.java25.springboot4.mongodb.repositories.UserRepository;
import reactor.core.publisher.Mono;


@Service
@Primary
//public class JwtUserDetailsService implements ReactiveUserDetailsService {
public class JwtUserDetailsService implements ReactiveUserDetailsService, ReactiveUserDetailsPasswordService {

    private final UserRepository userRepository;

    public JwtUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public Mono<UserDetails> findByUsername(String username) {
        return userRepository.findByUsername(username)
                .cast(UserDetails.class) 
                .switchIfEmpty(Mono.defer(() -> 
                    Mono.error(new UsernameNotFoundException("User not found: " + username))
                ));
    }

    public Mono<User> updatePassword(User user, String newPassword) {
        return userRepository.findByUsername(user.getUsername())        		
            .flatMap(u -> {
                u.setPassword(newPassword);
                return userRepository.save(u);
            });
    }

    @Override
    public Mono<UserDetails> updatePassword(UserDetails user, @Nullable String newPassword) {
        return userRepository.findByUsername(user.getUsername())
                .flatMap(u -> {
                    u.setPassword(newPassword);
                    return userRepository.save(u);
                })
                .map(savedUser -> (UserDetails) savedUser);
    }    
}
