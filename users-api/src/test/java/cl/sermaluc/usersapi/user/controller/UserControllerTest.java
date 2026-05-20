package cl.sermaluc.usersapi.user.controller;

import cl.sermaluc.usersapi.shared.exception.ResourceNotFoundException;
import cl.sermaluc.usersapi.user.dto.UserRequestDto;
import cl.sermaluc.usersapi.user.dto.UserResponseDto;
import cl.sermaluc.usersapi.user.dto.UserUpdateDto;
import cl.sermaluc.usersapi.user.service.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(UserController.class)
@AutoConfigureMockMvc(addFilters = false)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserService userService;

    // --- helpers ---

    private UserResponseDto buildResponse(Long id) {
        return new UserResponseDto(
            id,
            "Juan",
            "Perez",
            12345678L,
            "K",
            LocalDate.of(1990, 1, 1),
            "test@example.com",
            Instant.parse("2024-01-01T00:00:00Z"),
            Instant.parse("2024-01-01T00:00:00Z")
        );
    }

    // --- findAll ---

    @Test
    void findAll_should_returnOk_when_usersExist() throws Exception {
        when(userService.findAll()).thenReturn(List.of(buildResponse(1L)));

        mockMvc.perform(get("/api/users"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].id").value(1))
            .andExpect(jsonPath("$[0].email").value("test@example.com"));
    }

    // --- findById ---

    @Test
    void findById_should_returnOk_when_userExists() throws Exception {
        when(userService.findById(1L)).thenReturn(buildResponse(1L));

        mockMvc.perform(get("/api/users/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.firstName").value("Juan"));
    }

    @Test
    void findById_should_return404_when_userNotFound() throws Exception {
        when(userService.findById(99L)).thenThrow(new ResourceNotFoundException("User not found with id: 99"));

        mockMvc.perform(get("/api/users/99"))
            .andExpect(status().isNotFound());
    }

    // --- create ---

    @Test
    void create_should_return201_when_validRequest() throws Exception {
        UserRequestDto request = new UserRequestDto(
            "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        when(userService.create(any(UserRequestDto.class))).thenReturn(buildResponse(1L));

        mockMvc.perform(post("/api/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.email").value("test@example.com"));
    }

    // --- update ---

    @Test
    void update_should_return200_when_validRequest() throws Exception {
        UserUpdateDto request = new UserUpdateDto(
            "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        when(userService.update(eq(1L), any(UserUpdateDto.class))).thenReturn(buildResponse(1L));

        mockMvc.perform(put("/api/users/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    void create_should_return400_when_bodyInvalid() throws Exception {
        mockMvc.perform(post("/api/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
            .andExpect(status().isBadRequest());
    }

    // --- update ---

    @Test
    void update_should_return404_when_userNotFound() throws Exception {
        UserUpdateDto request = new UserUpdateDto(
            "Juan", "Perez", 12345678L, "K",
            LocalDate.of(1990, 1, 1), "test@example.com"
        );
        when(userService.update(eq(99L), any(UserUpdateDto.class)))
            .thenThrow(new ResourceNotFoundException("usuario no encontrado con id: 99"));

        mockMvc.perform(put("/api/users/99")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isNotFound());
    }

    @Test
    void update_should_return400_when_bodyInvalid() throws Exception {
        mockMvc.perform(put("/api/users/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
            .andExpect(status().isBadRequest());
    }

    // --- delete ---

    @Test
    void delete_should_return204_when_userExists() throws Exception {
        doNothing().when(userService).delete(1L);

        mockMvc.perform(delete("/api/users/1"))
            .andExpect(status().isNoContent());
    }

    @Test
    void delete_should_return404_when_userNotFound() throws Exception {
        doThrow(new ResourceNotFoundException("usuario no encontrado con id: 99"))
            .when(userService).delete(99L);

        mockMvc.perform(delete("/api/users/99"))
            .andExpect(status().isNotFound());
    }
}
