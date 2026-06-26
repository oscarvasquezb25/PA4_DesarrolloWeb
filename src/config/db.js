const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`Conexión exitosa a MongoDB: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error de conexión a la base de datos: ${error.message}`);
        process.exit(1); // Detiene la aplicación si hay un fallo crítico
    }
};

module.exports = connectDB;