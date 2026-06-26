const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Task = require('../models/task.model');

// Configuración previa a la ejecución de las pruebas
beforeAll(async () => {
    // Conexión a una base de datos aislada para Testing
    const testDBUri = 'mongodb://localhost:27017/taskflow_test_db';
    await mongoose.connect(testDBUri);
});

// Limpieza de datos posterior a cada caso de prueba
afterEach(async () => {
    await Task.deleteMany({});
});

// Cierre definitivo de conexiones de base de datos
afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.connection.close();
});

describe('Pruebas de Integración - Endpoint /api/tasks', () => {
    
    test('Debería registrar una nueva tarea exitosamente (POST)', async () => {
        const mockTask = {
            title: 'Implementar Testing Unitario',
            description: 'Escribir suites de pruebas con Jest y Supertest',
            priority: 'Alta',
            status: 'Pendiente',
            assignedUser: 'Carlos Mendoza'
        };

        const response = await request(app)
            .post('/api/tasks')
            .send(mockTask);

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('_id');
        expect(response.body.title).toBe(mockTask.title);
    });

    test('Debería retornar un código 400 si falta un atributo requerido', async () => {
        const invalidTask = {
            description: 'Tarea sin título ni responsable'
        };

        const response = await request(app)
            .post('/api/tasks')
            .send(invalidTask);

        expect(response.statusCode).toBe(400);
    });
});