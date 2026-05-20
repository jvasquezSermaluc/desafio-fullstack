# Users API

REST API para la gestión de usuarios con documentación OpenAPI.

## Tecnologías

| Tecnología | Versión |
|---|---|
| Java | 17 |
| Spring Boot | 3.5.15 |
| Spring Data JPA | 3.x |
| H2 Database | En memoria |
| springdoc-openapi | 2.8.17 |
| Lombok | 1.18.x |
| Maven | 3.x |

## Requisitos previos

- Java 17+
- Maven 3.8+ (o usar el wrapper `./mvnw` incluido)

## Ejecución

```bash
./mvnw spring-boot:run
```

La aplicación queda disponible en `http://localhost:8080`.

## Documentación de la API

| URL | Descripción |
|---|---|
| `http://localhost:8080/swagger-ui/index.html` | Swagger UI interactivo |
| `http://localhost:8080/v3/api-docs` | Especificación OpenAPI JSON |

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/users` | Listar todos los usuarios |
| GET | `/api/users/{id}` | Obtener usuario por ID |
| POST | `/api/users` | Crear nuevo usuario |
| PUT | `/api/users/{id}` | Actualizar usuario |
| DELETE | `/api/users/{id}` | Eliminar usuario |

## Modelo de usuario

| Campo | Tipo | Restricciones |
|---|---|---|
| `firstName` | String | Obligatorio, máx. 60 caracteres |
| `lastName` | String | Obligatorio, máx. 60 caracteres |
| `rut` | Long | Obligatorio, positivo, único |
| `dv` | String | Obligatorio, dígito o letra K |
| `birthDate` | Date | Obligatorio, fecha pasada |
| `email` | String | Obligatorio, formato válido, único |

## Estructura del proyecto

```
src/main/java/cl/sermaluc/usersapi/
├── config/
│   └── OpenApiConfig
├── shared/exception/
│   ├── GlobalExceptionHandler
│   ├── ApiError
│   ├── ResourceNotFoundException
│   └── DuplicateFieldException
└── user/
    ├── controller/     UserController
    ├── domain/         User
    ├── dto/            UserRequestDto, UserResponseDto, UserUpdateDto
    ├── mapper/         UserMapper
    ├── repository/     UserRepository
    └── service/        UserService, UserServiceImpl
```

## Códigos de respuesta

| Código | Descripción |
|---|---|
| 200 | OK |
| 201 | Usuario creado |
| 204 | Usuario eliminado |
| 400 | Error de validación — responde con `fieldErrors` |
| 404 | Usuario no encontrado |
| 409 | RUT o correo duplicado — responde con array `errors` |

## Tests

```bash
./mvnw test
```

56 tests entre unit, slice (`@WebMvcTest`, `@DataJpaTest`) e integración (`@SpringBootTest`).
Cobertura de branches: 100%.

## Consola H2

Disponible en `http://localhost:8080/h2-console` durante el desarrollo.

| Campo | Valor |
|---|---|
| JDBC URL | `jdbc:h2:mem:usersdb` |
| Usuario | `sa` |
| Password | *(vacío)* |
