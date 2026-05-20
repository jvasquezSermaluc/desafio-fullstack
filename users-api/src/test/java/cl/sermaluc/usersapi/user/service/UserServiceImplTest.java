package cl.sermaluc.usersapi.user.service;

import cl.sermaluc.usersapi.shared.exception.DuplicateFieldException;
import cl.sermaluc.usersapi.shared.exception.ResourceNotFoundException;
import cl.sermaluc.usersapi.user.domain.User;
import cl.sermaluc.usersapi.user.dto.UserRequestDto;
import cl.sermaluc.usersapi.user.dto.UserResponseDto;
import cl.sermaluc.usersapi.user.dto.UserUpdateDto;
import cl.sermaluc.usersapi.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceImplTest {

    @Mock
    private UserRepository userRepository;

    private UserServiceImpl userService;

    @BeforeEach
    void setUp() {
        userService = new UserServiceImpl(userRepository);
    }

    // --- findAll ---

    @Test
    void findAll_should_returnProjectedList() {
        when(userRepository.findAllUsers()).thenReturn(List.of(buildResponse(1L)));

        List<UserResponseDto> result = userService.findAll();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).id()).isEqualTo(1L);
    }

    // --- findById ---

    @Test
    void findById_should_returnProjected_when_exists() {
        when(userRepository.findUserById(1L)).thenReturn(Optional.of(buildResponse(1L)));

        UserResponseDto result = userService.findById(1L);

        assertThat(result.id()).isEqualTo(1L);
        assertThat(result.email()).isEqualTo("test@example.com");
    }

    @Test
    void findById_should_throwNotFound_when_missing() {
        when(userRepository.findUserById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.findById(99L))
            .isInstanceOf(ResourceNotFoundException.class)
            .hasMessageContaining("99");
    }

    // --- create ---

    @Test
    void create_should_save_and_return_projected() {
        UserRequestDto dto = new UserRequestDto(
            "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        User savedUser = buildEntity(1L);
        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(userRepository.findUserById(1L)).thenReturn(Optional.of(buildResponse(1L)));

        UserResponseDto result = userService.create(dto);

        verify(userRepository).save(any(User.class));
        assertThat(result.id()).isEqualTo(1L);
    }

    @Test
    void create_should_throwDuplicate_when_rutExists() {
        UserRequestDto dto = new UserRequestDto(
            "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "other@example.com"
        );
        when(userRepository.existsByRut(12345678L)).thenReturn(true);
        when(userRepository.existsByEmail("other@example.com")).thenReturn(false);

        assertThatThrownBy(() -> userService.create(dto))
            .isInstanceOf(DuplicateFieldException.class)
            .satisfies(e -> assertThat(((DuplicateFieldException) e).getErrors())
                .containsExactly("El RUT ya está registrado"));
    }

    @Test
    void create_should_throwDuplicate_when_emailExists() {
        UserRequestDto dto = new UserRequestDto(
            "Juan", "Perez", 99999999L, "9",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        when(userRepository.existsByRut(99999999L)).thenReturn(false);
        when(userRepository.existsByEmail("test@example.com")).thenReturn(true);

        assertThatThrownBy(() -> userService.create(dto))
            .isInstanceOf(DuplicateFieldException.class)
            .satisfies(e -> assertThat(((DuplicateFieldException) e).getErrors())
                .containsExactly("El correo electrónico ya está registrado"));
    }

    @Test
    void create_should_throwDuplicate_with_bothErrors_when_rutAndEmailExist() {
        UserRequestDto dto = new UserRequestDto(
            "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        when(userRepository.existsByRut(12345678L)).thenReturn(true);
        when(userRepository.existsByEmail("test@example.com")).thenReturn(true);

        assertThatThrownBy(() -> userService.create(dto))
            .isInstanceOf(DuplicateFieldException.class)
            .satisfies(e -> assertThat(((DuplicateFieldException) e).getErrors()).hasSize(2));
    }

    // --- update ---

    @Test
    void update_should_returnUpdated_when_sameRutAndEmail() {
        UserUpdateDto dto = new UserUpdateDto(
            "Maria", "Lopez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        User existing = buildEntity(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(userRepository.save(any(User.class))).thenReturn(existing);
        when(userRepository.findUserById(1L)).thenReturn(Optional.of(buildResponse(1L)));

        UserResponseDto result = userService.update(1L, dto);

        verify(userRepository).save(existing);
        assertThat(result.id()).isEqualTo(1L);
    }

    @Test
    void update_should_returnUpdated_when_differentRutAndEmail_neitherExists() {
        UserUpdateDto dto = new UserUpdateDto(
            "Maria", "Lopez", 99999999L, "9",
            LocalDate.of(1990, 1, 1), "new@example.com"
        );
        User existing = buildEntity(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(userRepository.existsByRut(99999999L)).thenReturn(false);
        when(userRepository.existsByEmail("new@example.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(existing);
        when(userRepository.findUserById(1L)).thenReturn(Optional.of(buildResponse(1L)));

        userService.update(1L, dto);

        verify(userRepository).save(existing);
    }

    @Test
    void update_should_throwNotFound_when_userMissing() {
        UserUpdateDto dto = new UserUpdateDto(
            "Maria", "Lopez", 99999999L, "9",
            LocalDate.of(1990, 1, 1), "new@example.com"
        );
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.update(99L, dto))
            .isInstanceOf(ResourceNotFoundException.class)
            .hasMessageContaining("99");
    }

    @Test
    void update_should_throwDuplicate_when_rutChangedAndExists() {
        UserUpdateDto dto = new UserUpdateDto(
            "Juan", "Perez", 99999999L, "9",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        User existing = buildEntity(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(userRepository.existsByRut(99999999L)).thenReturn(true);

        assertThatThrownBy(() -> userService.update(1L, dto))
            .isInstanceOf(DuplicateFieldException.class)
            .satisfies(e -> assertThat(((DuplicateFieldException) e).getErrors())
                .containsExactly("El RUT ya está registrado"));
    }

    @Test
    void update_should_throwDuplicate_when_emailChangedAndExists() {
        UserUpdateDto dto = new UserUpdateDto(
            "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "other@example.com"
        );
        User existing = buildEntity(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(userRepository.existsByEmail("other@example.com")).thenReturn(true);

        assertThatThrownBy(() -> userService.update(1L, dto))
            .isInstanceOf(DuplicateFieldException.class)
            .satisfies(e -> assertThat(((DuplicateFieldException) e).getErrors())
                .containsExactly("El correo electrónico ya está registrado"));
    }

    // --- delete ---

    @Test
    void delete_should_callRepository_when_userExists() {
        User user = buildEntity(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        userService.delete(1L);

        verify(userRepository).delete(user);
    }

    @Test
    void delete_should_throwNotFound_when_userMissing() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.delete(99L))
            .isInstanceOf(ResourceNotFoundException.class);

        verify(userRepository, never()).delete(any());
    }

    // --- helpers ---

    private UserResponseDto buildResponse(Long id) {
        return new UserResponseDto(
            id, "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "test@example.com",
            Instant.now(), Instant.now()
        );
    }

    private User buildEntity(Long id) {
        User user = new User();
        user.setId(id);
        user.setFirstName("Juan");
        user.setLastName("Perez");
        user.setRut(12345678L);
        user.setDv("K");
        user.setBirthDate(LocalDate.of(1990, 1, 1));
        user.setEmail("test@example.com");
        user.setCreatedAt(Instant.now());
        user.setUpdatedAt(Instant.now());
        return user;
    }
}
