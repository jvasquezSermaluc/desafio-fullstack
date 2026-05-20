package cl.sermaluc.usersapi.user.repository;

import cl.sermaluc.usersapi.user.domain.User;
import cl.sermaluc.usersapi.user.dto.UserResponseDto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    boolean existsByEmail(String email);

    boolean existsByRut(Long rut);

    @Query("""
        SELECT new cl.sermaluc.usersapi.user.dto.UserResponseDto(
            u.id, u.firstName, u.lastName, u.rut, u.dv,
            u.birthDate, u.email, u.createdAt, u.updatedAt)
        FROM User u
        ORDER BY u.id ASC
        """)
    List<UserResponseDto> findAllUsers();

    @Query("""
        SELECT new cl.sermaluc.usersapi.user.dto.UserResponseDto(
            u.id, u.firstName, u.lastName, u.rut, u.dv,
            u.birthDate, u.email, u.createdAt, u.updatedAt)
        FROM User u
        WHERE u.id = :id
        """)
    Optional<UserResponseDto> findUserById(@Param("id") Long id);
}
