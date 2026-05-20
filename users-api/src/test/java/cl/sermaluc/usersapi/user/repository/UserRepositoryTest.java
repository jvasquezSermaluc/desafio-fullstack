package cl.sermaluc.usersapi.user.repository;

import cl.sermaluc.usersapi.user.domain.User;
import cl.sermaluc.usersapi.user.dto.UserResponseDto;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class UserRepositoryTest {

    @Autowired
    private TestEntityManager em;

    @Autowired
    private UserRepository userRepository;

    private User buildUser(String email, Long rut, String dv) {
        User u = new User();
        u.setFirstName("Test");
        u.setLastName("User");
        u.setRut(rut);
        u.setDv(dv);
        u.setBirthDate(LocalDate.of(1990, 1, 1));
        u.setEmail(email);
        return u;
    }

    // --- findAllUsers ---

    @Test
    void findAllUsers_should_returnAllPersistedUsers() {
        em.persistAndFlush(buildUser("a@example.com", 11111111L, "1"));
        em.persistAndFlush(buildUser("b@example.com", 22222222L, "2"));

        List<UserResponseDto> result = userRepository.findAllUsers();

        assertThat(result).hasSizeGreaterThanOrEqualTo(2);
    }

    // --- findUserById ---

    @Test
    void findUserById_should_returnDto_when_exists() {
        User saved = em.persistAndFlush(buildUser("found@example.com", 12345678L, "K"));

        Optional<UserResponseDto> result = userRepository.findUserById(saved.getId());

        assertThat(result).isPresent();
        assertThat(result.get().id()).isEqualTo(saved.getId());
        assertThat(result.get().email()).isEqualTo("found@example.com");
    }

    @Test
    void findUserById_should_returnEmpty_when_missing() {
        Optional<UserResponseDto> result = userRepository.findUserById(999L);

        assertThat(result).isEmpty();
    }

    // --- existsByEmail ---

    @Test
    void existsByEmail_should_returnTrue_when_emailExists() {
        em.persistAndFlush(buildUser("exists@example.com", 11111111L, "1"));

        assertThat(userRepository.existsByEmail("exists@example.com")).isTrue();
    }

    @Test
    void existsByEmail_should_returnFalse_when_emailNotFound() {
        assertThat(userRepository.existsByEmail("nobody@example.com")).isFalse();
    }

    // --- existsByRut ---

    @Test
    void existsByRut_should_returnTrue_when_rutExists() {
        em.persistAndFlush(buildUser("rut@example.com", 99999999L, "9"));

        assertThat(userRepository.existsByRut(99999999L)).isTrue();
    }
}
