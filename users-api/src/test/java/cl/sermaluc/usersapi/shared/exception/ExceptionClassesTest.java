package cl.sermaluc.usersapi.shared.exception;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class ExceptionClassesTest {

    @Test
    void duplicateFieldException_stores_errors_and_message() {
        List<String> errors = List.of("El RUT ya está registrado", "El email ya existe");

        DuplicateFieldException ex = new DuplicateFieldException(errors);

        assertThat(ex.getErrors()).isEqualTo(errors);
        assertThat(ex.getMessage()).contains("El RUT ya está registrado");
    }

    @Test
    void resourceNotFoundException_stores_message() {
        ResourceNotFoundException ex = new ResourceNotFoundException("usuario no encontrado con id: 1");

        assertThat(ex.getMessage()).isEqualTo("usuario no encontrado con id: 1");
    }
}
