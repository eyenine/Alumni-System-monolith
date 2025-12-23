# Alumni Service - Unified Monolithic Service

This is the consolidated monolithic service that combines all microservices into a single application.

## Database Setup

Create the database:
```sql
CREATE DATABASE IF NOT EXISTS alumni_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

The service will automatically create all tables on startup using Flyway migrations.

## Configuration

- **Port:** 8080
- **Database:** `alumni_db` (MySQL)
- **Username:** root
- **Password:** Eyenineiit2002

## API Endpoints

All endpoints are under `/api/`:

- **Auth:** `/api/auth/register`, `/api/auth/login`, `/api/auth/refresh`
- **Users:** `/api/users/**`
- **Profiles:** `/api/profiles/**`
- **Events:** `/api/events/**`
- **Jobs:** `/api/jobs/**`

## Running the Service

1. Ensure MySQL is running with the database created
2. Run `AlumniServiceApplication.java` in IntelliJ IDEA
3. Or use Maven: `mvn spring-boot:run` from the `alumni-service` directory

## Frontend

The frontend is already configured to connect to `http://localhost:8080`.

Set environment variable if needed:
```bash
VITE_API_BASE_URL=http://localhost:8080
```

