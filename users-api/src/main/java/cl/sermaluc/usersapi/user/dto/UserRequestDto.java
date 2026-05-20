package cl.sermaluc.usersapi.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record UserRequestDto(
    @NotBlank(message = "El nombre es obligatorio") @Size(max = 60)
    String firstName,

    @NotBlank(message = "El apellido es obligatorio") @Size(max = 60)
    String lastName,

    @NotNull(message = "El RUT es obligatorio") @Positive(message = "El RUT debe ser un número positivo")
    Long rut,

    @NotBlank(message = "El dígito verificador es obligatorio") @Pattern(regexp = "[0-9Kk]", message = "El dígito verificador debe ser un número o la letra K")
    String dv,

    @NotNull(message = "La fecha de nacimiento es obligatoria") @Past(message = "La fecha de nacimiento debe ser una fecha pasada")
    LocalDate birthDate,

    @NotBlank(message = "El correo electrónico es obligatorio") @Email(message = "El correo electrónico no tiene un formato válido") @Size(max = 120)
    String email
) {}
