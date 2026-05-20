package cl.sermaluc.usersapi.user.domain;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

class UserTest {

    private User buildUser(Long id) {
        User u = new User();
        u.setId(id);
        u.setFirstName("Juan");
        u.setLastName("Perez");
        u.setRut(12345678L);
        u.setDv("K");
        u.setBirthDate(LocalDate.of(1990, 1, 1));
        u.setEmail("juan@example.com");
        return u;
    }

    // --- equals ---

    @Test
    void equals_same_instance_returnsTrue() {
        User u = buildUser(1L);
        assertThat(u).isEqualTo(u);
    }

    @Test
    void equals_null_returnsFalse() {
        assertThat(buildUser(1L)).isNotEqualTo(null);
    }

    @Test
    void equals_differentType_returnsFalse() {
        assertThat(buildUser(1L)).isNotEqualTo("not a user");
    }

    @Test
    void equals_sameId_returnsTrue() {
        assertThat(buildUser(1L)).isEqualTo(buildUser(1L));
    }

    @Test
    void equals_differentId_returnsFalse() {
        assertThat(buildUser(1L)).isNotEqualTo(buildUser(2L));
    }

    @Test
    void equals_nullId_returnsFalse() {
        User u1 = buildUser(null);
        User u2 = buildUser(null);
        assertThat(u1).isNotEqualTo(u2);
    }

    // --- hashCode ---

    @Test
    void hashCode_sameId_equalHash() {
        assertThat(buildUser(1L).hashCode()).isEqualTo(buildUser(1L).hashCode());
    }

    @Test
    void hashCode_nullId_doesNotThrow() {
        User u = buildUser(null);
        assertThat(u.hashCode()).isNotNull();
    }
}
