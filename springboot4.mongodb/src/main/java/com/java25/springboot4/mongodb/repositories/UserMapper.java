package com.java25.springboot4.mongodb.repositories;

import org.mapstruct.Mapper;
import com.java25.springboot4.mongodb.dto.UserlistDto;
import com.java25.springboot4.mongodb.entities.User;
import java.util.List;

@Mapper(componentModel = "spring")
public interface UserMapper {

    UserlistDto toDto(User user);

    List<UserlistDto> toDtoList(List<User> users);
}
