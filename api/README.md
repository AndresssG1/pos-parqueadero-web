# POS Parqueadero API (Spring Boot)

## Requisitos
- Java 21
- Maven 3.9+
- MySQL/MariaDB (o usar `docker-compose` del monorepo)
- Variables: ver `.env.example` en el root

## Ejecutar local
```bash
mvn spring-boot:run
```

## Migraciones
Usamos **Flyway**. Los scripts viven en `src/main/resources/db/migration`.
