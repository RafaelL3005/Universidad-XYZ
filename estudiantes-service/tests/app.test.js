const request = require('supertest');

jest.mock('../src/config/db', () => ({
    query: jest.fn()
}));

const app = require('../src/app');

describe('Pruebas del microservicio de estudiantes', () => {

    test('Debe mostrar que el microservicio está funcionando', async () => {
        const respuesta = await request(app).get('/');

        expect(respuesta.statusCode).toBe(200);
        expect(respuesta.body.servicio).toBe('Estudiantes');
        expect(respuesta.body.estado).toBe('Activo');
    });

    test('Debe rechazar el registro si faltan campos', async () => {
        const respuesta = await request(app)
            .post('/api/estudiantes')
            .send({});

        expect(respuesta.statusCode).toBe(400);
        expect(respuesta.body.mensaje).toBe('Todos los campos son obligatorios');
    });

        test('Debe rechazar un correo con formato inválido', async () => {
        const respuesta = await request(app)
            .post('/api/estudiantes')
            .send({
                codigo: 'EST002',
                nombres: 'Maria',
                apellidos: 'Lopez',
                correo: 'correo-invalido',
                carrera: 'Ingenieria de Sistemas'
            });

        expect(respuesta.statusCode).toBe(400);
        expect(respuesta.body.mensaje).toBe('El formato del correo no es válido');
    });

});