# UNIVERSIDAD XYZ
## Plataforma Backend basada en Microservicios

### 1. Descripción del proyecto
El proyecto Universidad XYZ consiste en una plataforma backend desarrollada mediante una arquitectura de microservicios, que permite gestionar la información de estudiantes y cursos mediante servicios REST.

### 2. Tecnologías utilizadas
- Node.js
- Express.js
- MySQL 8.0
- Docker y Docker Compose
- Jest
- Supertest
- Git y GitHub
- Postman

### 3. Arquitectura del sistema

El sistema está compuesto por cuatro servicios principales:

**MySQL:** administra dos bases de datos independientes:
- db_estudiantes
- db_cursos

**Microservicio de estudiantes:** permite registrar, consultar, actualizar y eliminar estudiantes.

**Microservicio de cursos:** permite registrar, consultar, actualizar y eliminar cursos.

**API Gateway:** centraliza las solicitudes y las redirige al microservicio correspondiente.

### 4. Estructura del proyecto

```text
universidad-xyz/
├── estudiantes-service/
│   ├── src/
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
├── cursos-service/
│   ├── src/
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
├── api-gateway/
│   ├── src/
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
├── database/
│   └── init.sql
├── docker-compose.yml
├── .gitignore
└── README.md
```

### 5. Puertos de los servicios

| Servicio | Puerto |
|---|---|
| API Gateway | 3000 |
| Estudiantes | 3001 |
| Cursos | 3002 |
| MySQL | 3307 |

### 6. Endpoints de la API

**Estudiantes**
- GET /api/estudiantes
- GET /api/estudiantes/:id
- POST /api/estudiantes
- PUT /api/estudiantes/:id
- DELETE /api/estudiantes/:id

**Cursos**
- GET /api/cursos
- GET /api/cursos/:id
- POST /api/cursos
- PUT /api/cursos/:id
- DELETE /api/cursos/:id

Los endpoints también pueden utilizarse a través del API Gateway, cambiando el puerto por 3000.

### 7. Pruebas automáticas

Se utilizan Jest y Supertest para verificar el funcionamiento de los microservicios.

Pruebas realizadas:
- Verificación del funcionamiento del servicio.
- Validación de campos obligatorios.
- Validación del formato del correo electrónico.
- Validación de créditos positivos.

Se obtuvieron seis pruebas aprobadas: tres para estudiantes y tres para cursos.

### 8. Ejecución del proyecto

Para construir e iniciar los contenedores:

```bash
docker compose up -d --build
```

Para comprobar los contenedores:

```bash
docker compose ps
```

Para detener los servicios:

```bash
docker compose down
```

### 9. Repositorio

GitHub: https://github.com/RafaelL3005/Universidad-XYZ