package cl.sermaluc.usersapi.user.mapper;

import cl.sermaluc.usersapi.user.domain.User;
import cl.sermaluc.usersapi.user.dto.UserRequestDto;
import cl.sermaluc.usersapi.user.dto.UserUpdateDto;

public final class UserMapper {

    private UserMapper() {}

    public static User toEntity(UserRequestDto dto) {
        User user = new User();
        user.setFirstName(dto.firstName());
        user.setLastName(dto.lastName());
        user.setRut(dto.rut());
        user.setDv(dto.dv());
        user.setBirthDate(dto.birthDate());
        user.setEmail(dto.email());
        return user;
    }

    public static void updateEntity(User user, UserUpdateDto dto) {
        user.setFirstName(dto.firstName());
        user.setLastName(dto.lastName());
        user.setRut(dto.rut());
        user.setDv(dto.dv());
        user.setBirthDate(dto.birthDate());
        user.setEmail(dto.email());
    }
}
