package cl.sermaluc.usersapi.user.dto;

import java.time.Instant;
import java.time.LocalDate;

public record UserResponseDto(
    Long id,
    String firstName,
    String lastName,
    Long rut,
    String dv,
    LocalDate birthDate,
    String email,
    Instant createdAt,
    Instant updatedAt
) {}
