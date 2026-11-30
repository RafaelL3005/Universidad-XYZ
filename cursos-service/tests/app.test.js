
const request = require('supertest');

jest.mock('../src/config/db', () => ({
    query: jest.fn((sql, callback) => {
        callback(null, []);
    })
}));

const app = require('../src/app');

describe('Pruebas del microservicio de cursos', () => {

    test('Debe mostrar que el microservicio está funcionando', async () => {
        const respuesta = await request(app).get('/');

        expect(respuesta.statusCode).toBe(200);
        expect(respuesta.body.servicio).toBe('Cursos');
        expect(respuesta.body.estado).toBe('Activo');
    });

    test('Debe rechazar el registro si faltan campos', async () => {
        const respuesta = await request(app)
            .post('/api/cursos')
            .send({});

        expect(respuesta.statusCode).toBe(400);
        expect(respuesta.body.mensaje).toBe('Todos los campos son obligatorios');
    });

    test('Debe rechazar créditos negativos', async () => {
        const respuesta = await request(app)
            .post('/api/cursos')
            .send({
                codigo: 'CUR002',
                nombre: 'Matematica',
                creditos: -2,
                docente: 'Carlos Ramirez'
            });

        expect(respuesta.statusCode).toBe(400);
        expect(respuesta.body.mensaje).toBe('Los créditos deben ser un número entero positivo');
    });

    test('Debe listar todos los cursos', async () => {
        const respuesta = await request(app)
            .get('/api/cursos');

        expect(respuesta.statusCode).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true);
        expect(respuesta.body).toEqual([]);
    });

});
