require('dotenv').config();
const app = require('./app');
const connectDB = async () => {
    const db = require('./config/db');
    await db();
};

const startServer = async () => {
    await connectDB();
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose de manera óptima en el puerto: ${PORT}`);
        console.log(`Documentación de la API disponible en: http://localhost:${PORT}/api-docs`);
    });
};

startServer();