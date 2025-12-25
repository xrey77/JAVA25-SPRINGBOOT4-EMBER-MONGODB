package com.java25.springboot4.mongodb.controllers.users;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.java25.springboot4.mongodb.dto.UserlistDto;
import com.java25.springboot4.mongodb.services.UserService;

import reactor.core.publisher.Flux;

@RestController
@RequestMapping("/api")
public class GetAllUsers {

	private final UserService userService;
	
	public GetAllUsers(UserService userService) {
		this.userService = userService;
	}
	
	@GetMapping(path="/getallusers")
    public Flux<UserlistDto> getUsers() {
		return userService.getAllUsers();
	}
			
}