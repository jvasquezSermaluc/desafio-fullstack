package cl.sermaluc.usersapi.shared.exception;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.core.MethodParameter;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.validation.BeanPropertyBindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.lang.reflect.Method;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class GlobalExceptionHandlerTest {

    private GlobalExceptionHandler handler;
    private MockHttpServletRequest request;

    @BeforeEach
    void setUp() {
        handler = new GlobalExceptionHandler();
        request = new MockHttpServletRequest();
        request.setRequestURI("/api/users");
    }

    @SuppressWarnings("unused")
    private void dummy(Object arg) {}

    // --- DuplicateFieldException ---

    @Test
    void handleDuplicateField_returns409_with_errors() {
        DuplicateFieldException ex = new DuplicateFieldException(List.of("El RUT ya está registrado"));

        ResponseEntity<ApiError> response = handler.handleDuplicateField(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(409);
        assertThat(response.getBody().errors()).containsExactly("El RUT ya está registrado");
        assertThat(response.getBody().path()).isEqualTo("/api/users");
    }

    // --- ResourceNotFoundException ---

    @Test
    void handleResourceNotFound_returns404() {
        ResourceNotFoundException ex = new ResourceNotFoundException("usuario no encontrado con id: 99");

        ResponseEntity<ApiError> response = handler.handleResourceNotFound(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(404);
        assertThat(response.getBody().message()).isEqualTo("usuario no encontrado con id: 99");
        assertThat(response.getBody().fieldErrors()).isNull();
    }

    // --- MethodArgumentNotValidException ---

    @Test
    void handleValidation_returns400_with_fieldErrors() throws Exception {
        Method method = getClass().getDeclaredMethod("dummy", Object.class);
        MethodParameter param = new MethodParameter(method, 0);
        BeanPropertyBindingResult binding = new BeanPropertyBindingResult(new Object(), "userRequestDto");
        binding.addError(new FieldError("userRequestDto", "email", "no debe estar vacío"));
        MethodArgumentNotValidException ex = new MethodArgumentNotValidException(param, binding);

        ResponseEntity<ApiError> response = handler.handleValidation(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(400);
        assertThat(response.getBody().fieldErrors()).containsKey("email");
        assertThat(response.getBody().fieldErrors().get("email")).isEqualTo("no debe estar vacío");
    }

    @Test
    void handleValidation_returns400_fieldError_null_message_defaults_to_invalido() throws Exception {
        Method method = getClass().getDeclaredMethod("dummy", Object.class);
        MethodParameter param = new MethodParameter(method, 0);
        BeanPropertyBindingResult binding = new BeanPropertyBindingResult(new Object(), "obj");
        binding.addError(new FieldError("obj", "rut", null, false, null, null, null));
        MethodArgumentNotValidException ex = new MethodArgumentNotValidException(param, binding);

        ResponseEntity<ApiError> response = handler.handleValidation(ex, request);

        assertThat(response.getBody().fieldErrors().get("rut")).isEqualTo("inválido");
    }

    // --- DataIntegrityViolationException ---

    @Test
    void handleDataIntegrity_returns409_rut_message() {
        DataIntegrityViolationException ex =
            new DataIntegrityViolationException("constraint [uk_users_rut_dv] violated");

        ResponseEntity<ApiError> response = handler.handleDataIntegrity(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(409);
        assertThat(response.getBody().message()).isEqualTo("El RUT ya está registrado");
    }

    @Test
    void handleDataIntegrity_returns409_email_message() {
        DataIntegrityViolationException ex =
            new DataIntegrityViolationException("constraint [uk_users_email] violated");

        ResponseEntity<ApiError> response = handler.handleDataIntegrity(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(409);
        assertThat(response.getBody().message()).isEqualTo("El correo electrónico ya está registrado");
    }

    @Test
    void handleDataIntegrity_returns409_generic_message_when_unknown_constraint() {
        DataIntegrityViolationException ex =
            new DataIntegrityViolationException("some other constraint");

        ResponseEntity<ApiError> response = handler.handleDataIntegrity(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(409);
        assertThat(response.getBody().message()).isEqualTo("El registro ya existe (valor duplicado)");
    }

    @Test
    void handleDataIntegrity_walks_cause_chain_to_find_constraint() {
        Throwable cause = new RuntimeException("nested uk_users_email constraint");
        DataIntegrityViolationException ex = new DataIntegrityViolationException("wrapper", cause);

        ResponseEntity<ApiError> response = handler.handleDataIntegrity(ex, request);

        assertThat(response.getBody().message()).isEqualTo("El correo electrónico ya está registrado");
    }

    // --- ResponseStatusException ---

    @Test
    void handleResponseStatus_returns_correct_status_with_reason() {
        ResponseStatusException ex = new ResponseStatusException(HttpStatus.FORBIDDEN, "no access");

        ResponseEntity<ApiError> response = handler.handleResponseStatus(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(403);
        assertThat(response.getBody().message()).isEqualTo("no access");
    }

    @Test
    void handleResponseStatus_uses_reasonPhrase_when_reason_is_null() {
        ResponseStatusException ex = new ResponseStatusException(HttpStatus.UNAUTHORIZED);

        ResponseEntity<ApiError> response = handler.handleResponseStatus(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(401);
        assertThat(response.getBody().message()).isEqualTo("Unauthorized");
    }

    @Test
    void handleResponseStatus_fallsBackTo500_when_statusCode_nonStandard() {
        ResponseStatusException ex = new ResponseStatusException(
            org.springframework.http.HttpStatusCode.valueOf(999), "custom error");

        ResponseEntity<ApiError> response = handler.handleResponseStatus(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(500);
    }

    @Test
    void handleDataIntegrity_handles_cause_with_null_message() {
        Throwable cause = new RuntimeException((String) null);
        DataIntegrityViolationException ex = new DataIntegrityViolationException("uk_users_email", cause);

        ResponseEntity<ApiError> response = handler.handleDataIntegrity(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(409);
        assertThat(response.getBody().message()).isEqualTo("El correo electrónico ya está registrado");
    }

    // --- Generic Exception ---

    @Test
    void handleGeneric_returns500() {
        Exception ex = new RuntimeException("unexpected boom");

        ResponseEntity<ApiError> response = handler.handleGeneric(ex, request);

        assertThat(response.getStatusCode().value()).isEqualTo(500);
        assertThat(response.getBody().message()).isEqualTo("Ocurrió un error inesperado");
    }
}
