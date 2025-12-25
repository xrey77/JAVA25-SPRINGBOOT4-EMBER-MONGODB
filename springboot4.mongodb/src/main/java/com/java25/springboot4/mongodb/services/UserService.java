package com.java25.springboot4.mongodb.services;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.java25.springboot4.mongodb.dto.ProfileDto;
import com.java25.springboot4.mongodb.dto.UserlistDto;
import com.java25.springboot4.mongodb.entities.User;
import com.java25.springboot4.mongodb.repositories.UserRepository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;


@ResponseStatus(HttpStatus.NOT_FOUND)
class UserNotFoundException extends RuntimeException {
    private static final long serialVersionUID = -414481884560828255L;

	public UserNotFoundException(String id) {
        super("User not found with id: " + id);
    }
}

@Service
public class UserService {

	private final UserRepository userRepository;
	private final ModelMapper modelMapper;
	private final PasswordEncoder passwordEncoder;
	
	@Autowired
	public UserService(
			UserRepository userRepository,
			TwoFactorAuthService twoFactorAuthService,
			PasswordEncoder passwordEncoder,
			ModelMapper modelMapper) {
		this.userRepository = userRepository;
		this.modelMapper = modelMapper;
		this.passwordEncoder = passwordEncoder;
	}			
	
    public Mono<User> getUserId(String id) {
    	 return userRepository.findById(id)
                 .switchIfEmpty(Mono.error(new RuntimeException("User not found with id: " + id)));    	
    }
      
    public Flux<UserlistDto> getAllUsers() {
        return userRepository.findAll()
                .map(user -> modelMapper.map(user, UserlistDto.class));
    }    
    	
    public Mono<UserDetails> findByUsername(String username) {
        return userRepository.findByUsername(username)
            .cast(UserDetails.class); 
    }
    
    public Mono<User> getUserinfo(String username) {
   	 return userRepository.findByUsername(username)
                .switchIfEmpty(Mono.error(new RuntimeException("User not found with username : " + username)));    	
   }
    
    public Mono<Boolean> findUserID(String id) {
        return userRepository.existsById(id);
    }    

    public Mono<User> changePassword(String id, String newPassword) {
        String encodedPassword = passwordEncoder.encode(newPassword);
        return userRepository.findById(id)
                .switchIfEmpty(Mono.error(new RuntimeException("User not found with id: " + id)))
                .flatMap(user -> {
                    user.setPassword(encodedPassword);
                    return userRepository.save(user); // Returns Mono<User>
                });
    }    
    
    
    public Mono<User> updateProfilepic(String id, String newfile) {
        return userRepository.findById(id)
            .switchIfEmpty(Mono.error(new RuntimeException("User not found with id: " + id)))
            .flatMap(user -> {
                user.setUserpic(newfile);
                return userRepository.save(user);
            });
    }        
    
    
    public Mono<User> enableMfa(String id, String secret, String qrcodebase64) {
        return userRepository.findById(id)
                // Fix: Pass Mono.error directly to switchIfEmpty
                .switchIfEmpty(Mono.error(() -> new UserNotFoundException(id)))
                .flatMap(user -> {
                    user.setSecret(secret);
                    user.setQrcodeurl(qrcodebase64);
                    return userRepository.save(user);
                });
    }    
        
    public Mono<User> disableMfa(String id) {
        return userRepository.findById(id)
                // Use specific exceptions for better status code mapping in WebFlux
                .switchIfEmpty(Mono.error(new UserNotFoundException(id))) 
                .flatMap(user -> {
                    user.setSecret(null);
                    user.setQrcodeurl(null);
                    return userRepository.save(user);
                });
    }
    
    public Mono<User> updateUserProfile(String id, ProfileDto profileDtls) {    	
        return userRepository.findById(id)
                .switchIfEmpty(Mono.error(new RuntimeException("User not found with id: " + id)))
                .map(existingUser -> {
                    modelMapper.map(profileDtls, existingUser);
                    return existingUser;
                })
                .flatMap(userRepository::save);            	
    }    
}

