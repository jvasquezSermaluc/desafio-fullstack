package cl.sermaluc.usersapi.user.mapper;

import cl.sermaluc.usersapi.user.domain.User;
import cl.sermaluc.usersapi.user.dto.UserRequestDto;
import cl.sermaluc.usersapi.user.dto.UserUpdateDto;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

class UserMapperTest {

    private static final LocalDate BIRTH_DATE = LocalDate.of(1990, 1, 1);

    @Test
    void toEntity_should_mapAllFields() {
        UserRequestDto dto = new UserRequestDto(
            "Juan", "Perez", 12345678L, "K", BIRTH_DATE, "juan@example.com"
        );

        User user = UserMapper.toEntity(dto);

        assertThat(user.getFirstName()).isEqualTo("Juan");
        assertThat(user.getLastName()).isEqualTo("Perez");
        assertThat(user.getRut()).isEqualTo(12345678L);
        assertThat(user.getDv()).isEqualTo("K");
        assertThat(user.getBirthDate()).isEqualTo(BIRTH_DATE);
        assertThat(user.getEmail()).isEqualTo("juan@example.com");
    }

    @Test
    void updateEntity_should_mutateAllFields() {
        User user = new User();
        user.setFirstName("Old");
        user.setLastName("Name");
        user.setRut(11111111L);
        user.setDv("1");
        user.setBirthDate(LocalDate.of(1980, 1, 1));
        user.setEmail("old@example.com");

        UserUpdateDto dto = new UserUpdateDto(
            "Juan", "Perez", 12345678L, "K", BIRTH_DATE, "new@example.com"
        );

        UserMapper.updateEntity(user, dto);

        assertThat(user.getFirstName()).isEqualTo("Juan");
        assertThat(user.getLastName()).isEqualTo("Perez");
        assertThat(user.getRut()).isEqualTo(12345678L);
        assertThat(user.getDv()).isEqualTo("K");
        assertThat(user.getBirthDate()).isEqualTo(BIRTH_DATE);
        assertThat(user.getEmail()).isEqualTo("new@example.com");
    }
}
