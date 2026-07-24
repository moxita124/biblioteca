# Biblioteca

Sistema de gestión de biblioteca con backend en Spring Boot y frontend en React. Permite administrar libros, usuarios y préstamos, con control de vencimientos, multas por atraso, renovaciones, límite de préstamos por usuario y autocompletado de datos de usuario vía RENIEC.

## Estructura del proyecto

```
biblioteca/
├── src/                    Backend (Spring Boot)
│   └── main/java/com/biblioteca/
│       ├── controller/     Endpoints REST
│       ├── service/        Lógica de negocio
│       ├── repository/     Acceso a datos (JPA)
│       ├── model/entity/   Entidades (Libro, Usuario, Prestamo)
│       ├── model/enums/    Estados y categorías
│       ├── dto/            Objetos de transferencia
│       └── exception/      Manejo global de errores
├── frontend/               Frontend (React + Vite)
│   └── src/
│       ├── components/     Vistas y componentes
│       ├── api.js          Cliente HTTP hacia el backend
│       └── utils.js        Funciones compartidas
└── pom.xml
```

## Funcionalidades

- **Libros**: catálogo con categorías fijas, búsqueda y filtro, control de stock.
- **Usuarios**: registro con autocompletado de nombre/apellido por DNI (API RENIEC), búsqueda, historial de préstamos por usuario.
- **Préstamos**: registro y devolución, límite de préstamos activos por usuario, renovación (una vez, +14 días), cálculo automático de multa por atraso, alerta de préstamos vencidos.
- **Resumen**: tablero con totales, alerta de vencidos y gráfico de libros más prestados.
- **Acerca de**: horario, reglas de préstamo (dinámicas desde el backend) y contacto.

## Requisitos

- Java 21
- Maven (incluido el wrapper `mvnw`)
- SQL Server
- Node.js 18+ (para el frontend)

## Backend

### Configuración

Edita `src/main/resources/application.properties` con tu conexión a SQL Server:

```properties
spring.datasource.url=jdbc:sqlserver://<servidor>;databaseName=biblioteca_db;encrypt=true;trustServerCertificate=true
spring.datasource.username=<usuario>
spring.datasource.password=<password>
```

También configura tu token de la API de RENIEC (apiperu.dev):

```properties
reniec.api.token=<tu_token>
```

Antes de iniciar, crea la base de datos `biblioteca_db` en SQL Server. Hibernate genera las tablas automáticamente (`ddl-auto=update`).

### Ejecutar

```powershell
.\mvnw.cmd spring-boot:run
```

El backend corre en `http://localhost:8081`.

### Endpoints principales

| Método | Ruta | Descripción |
|---|---|---|
| GET/POST | `/libros` | Listar / crear libros |
| PUT/DELETE | `/libros/{id}` | Editar / eliminar libro |
| GET | `/libros/categorias` | Categorías disponibles |
| GET/POST | `/usuarios` | Listar / crear usuarios |
| PUT/DELETE | `/usuarios/{id}` | Editar / eliminar usuario |
| GET | `/usuarios/dni/{dni}` | Buscar datos por DNI (RENIEC) |
| GET/POST | `/prestamos` | Listar / registrar préstamos |
| PUT | `/prestamos/{id}/devolucion` | Registrar devolución |
| PUT | `/prestamos/{id}/renovar` | Renovar préstamo |
| DELETE | `/prestamos/{id}` | Eliminar préstamo |
| GET | `/info` | Reglas del sistema (límites, plazos, multa) |

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Corre en `http://localhost:5173` y consume el backend en `http://localhost:8081`.

## Configuración por defecto

| Parámetro | Valor |
|---|---|
| Límite de préstamos activos por usuario | 3 |
| Días de préstamo | 14 |
| Días de renovación | 14 |
| Multa por día de atraso | S/ 1.00 |

Ajustables en `application.properties` bajo el prefijo `biblioteca.*`.
