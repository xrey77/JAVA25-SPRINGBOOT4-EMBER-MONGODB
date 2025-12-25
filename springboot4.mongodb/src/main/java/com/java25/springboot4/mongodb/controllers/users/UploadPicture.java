package com.java25.springboot4.mongodb.controllers.users;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.codec.multipart.FilePart;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import com.java25.springboot4.mongodb.services.FileStorageService;
import com.java25.springboot4.mongodb.services.UserService;
import org.springframework.http.MediaType;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api")
public class UploadPicture {

	private final UserService userService;	
    private final FileStorageService fileStorageService;
	
	public UploadPicture(
			FileStorageService fileStorageService,
			UserService userService) {
		this.userService = userService;
		this.fileStorageService = fileStorageService;
	}
		
	@PatchMapping(path="/uploadpicture/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public Mono<ResponseEntity<Map<String, String>>> uploadProfilePicture(
	        @RequestPart("userpic") Mono<FilePart> filePartMono, // Receive as Mono
	        @PathVariable String id) {

	    return userService.getUserId(id)
	            .flatMap(user -> filePartMono.flatMap(filePart -> {
	                // Logic to handle the file reactively
	                String oldpic = user.getUserpic();
	                
	                // Ensure your fileStorageService.storeFile is updated to handle FilePart
	                // and returns a Mono<String> (the new filename)
	                return fileStorageService.storeFile(filePart, id, oldpic)
	                        .flatMap(fileName -> userService.updateProfilepic(id, fileName)
	                                .thenReturn(ResponseEntity.ok(Map.of(
	                                        "message", "You have changed your profile picture successfully.",
	                                        "userpic", fileName
	                                ))));
	            }))
	            .switchIfEmpty(Mono.just(ResponseEntity.status(HttpStatus.NOT_FOUND)
	                    .body(Map.of("message", "User with ID " + id + " not found."))))
	            .onErrorResume(e -> Mono.just(ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
	                    .body(Map.of("message", "Internal error: " + e.getMessage()))));
	}
	
}