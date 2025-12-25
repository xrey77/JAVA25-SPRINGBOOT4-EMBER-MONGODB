package com.java25.springboot4.mongodb.controllers.users;

import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.java25.springboot4.mongodb.services.UserService;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api")
public class ChangePassword {

	private final UserService userService;
	
	public ChangePassword(UserService userService) {
		this.userService = userService;
	}
		
	@PatchMapping(path="/changepassword/{id}")
	public Mono<ResponseEntity<Object>> changePassword(@RequestBody Map<String, Object> jsonInput, @PathVariable String id) {
	    String newPassword = (String) jsonInput.get("password");

	    return userService.getUserId(id)
	            .flatMap(user -> userService.changePassword(id, newPassword)
	                .then(Mono.fromCallable(() -> {
	                    Map<String, Object> response = new LinkedHashMap<>();
	                    response.put("message", "You have changed your password successfully.");
	                    return ResponseEntity.ok((Object) response);
	                })))
	            .switchIfEmpty(Mono.just(ResponseEntity.status(HttpStatus.NOT_FOUND)
	                .body(Map.of("message", "User with ID " + id + " not found."))))
	            .onErrorResume(e -> Mono.just(ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
	                .body(Map.of("message", e.getMessage()))));
	}
		
}