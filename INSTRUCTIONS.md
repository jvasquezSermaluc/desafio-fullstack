# Instrucciones de ejecución — Desafío Previred

## Requisitos mínimos

| Herramienta       | Versión mínima |
|-------------------|----------------|
| Docker Engine     | 20.10          |
| Docker Compose    | v2.0 (plugin)  |

> Verificar versiones instaladas:
> ```bash
> docker --version
> docker compose version
> ```

---

## Levantar el proyecto

Desde la raíz del repositorio:

```bash
docker compose up --build -d
```

Levanta backend y frontend en una red compartida. El frontend espera a que el backend esté disponible antes de iniciar.

Para detener:

```bash
docker compose down
```

---

## URLs de acceso

| Servicio     | URL                                   |
|--------------|---------------------------------------|
| Frontend     | http://localhost                      |
| Backend API  | http://localhost:8080                 |
| Swagger UI   | http://localhost:8080/swagger-ui.html |
| H2 Console   | http://localhost:8080/h2-console      |

### Credenciales H2 Console

| Campo       | Valor                                                |
|-------------|------------------------------------------------------|
| JDBC URL    | `jdbc:h2:mem:usersdb;DB_CLOSE_DELAY=-1;MODE=LEGACY`  |
| User Name   | `sa`                                                 |
| Password    | *(vacío)*                                            |

> El campo JDBC URL viene con `~/test` por defecto — reemplazarlo con el valor de arriba.

---


## Ejecución local (sin Docker)

Solo si no se usa Docker. Requisitos mínimos adicionales:

| Herramienta | Versión mínima |
|-------------|----------------|
| Java JDK    | 17             |
| Node.js     | 20             |
| npm         | 9              |

### Backend

```bash
cd users-api
./mvnw spring-boot:run
```

> En Windows: `mvnw.cmd spring-boot:run`

### Frontend

```bash
cd desafio-front
npm install
npm run dev
```

Frontend disponible en `http://localhost:5173`. Iniciar el backend primero.

---

## Documentación

| Archivo                        | Descripción                              |
|-------------------------------|------------------------------------------|
| `users-api/README.md`         | Detalle del proyecto backend             |
| `users-api/openapi.yaml`      | Especificación OpenAPI de la API REST    |
| `desafio-front/README.md`     | Detalle del proyecto frontend            |

---

## Notas

- Base de datos **H2 in-memory**: datos no persisten al reiniciar. No requiere DB externa.
- `docker compose` (v2, plugin) — no confundir con `docker-compose` (v1, binario separado, deprecado).
