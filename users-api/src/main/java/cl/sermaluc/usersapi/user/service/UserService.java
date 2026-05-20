package cl.sermaluc.usersapi.user.service;

import cl.sermaluc.usersapi.user.dto.UserRequestDto;
import cl.sermaluc.usersapi.user.dto.UserResponseDto;
import cl.sermaluc.usersapi.user.dto.UserUpdateDto;

import java.util.List;

public interface UserService {

    List<UserResponseDto> findAll();

    UserResponseDto findById(Long id);

    UserResponseDto create(UserRequestDto dto);

    UserResponseDto update(Long id, UserUpdateDto dto);

    void delete(Long id);
}
