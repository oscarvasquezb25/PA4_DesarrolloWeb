const swaggerJSDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'TaskFlow Solutions API',
            version: '1.0.0',
            description: 'API RESTful para la gestión de tareas colaborativas dentro de un equipo de trabajo.',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de Desarrollo Local',
            },
        ],
    },
    apis: ['./src/routes/*.js'], // Ruta de escaneo de anotaciones de endpoints
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;