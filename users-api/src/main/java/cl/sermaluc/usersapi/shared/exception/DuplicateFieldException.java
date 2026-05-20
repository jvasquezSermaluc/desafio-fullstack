package cl.sermaluc.usersapi.shared.exception;

import java.util.List;

public class DuplicateFieldException extends RuntimeException {

    private final List<String> errors;

    public DuplicateFieldException(List<String> errors) {
        super("Campos duplicados: " + errors);
        this.errors = errors;
    }

    public List<String> getErrors() {
        return errors;
    }
}
