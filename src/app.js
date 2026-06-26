const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger.js');
const taskRoutes = require('./routes/task.routes');

const app = express();

// Middlewares Globales
app.use(cors());
app.use(express.json()); // Habilita el parsing de JSON en el cuerpo de peticiones

// Rutas de la Aplicación
app.use('/api/tasks', taskRoutes);

// Endpoint de la Documentación Interactiva Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Middleware de manejo de errores genéricos (Fallback)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Error interno del servidor backend.', error: err.message });
});

module.exports = app;