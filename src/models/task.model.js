const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'El título de la tarea es obligatorio.'],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    priority: {
        type: String,
        enum: ['Baja', 'Media', 'Alta'],
        default: 'Media'
    },
    status: {
        type: String,
        enum: ['Pendiente', 'En Progreso', 'Completada'],
        default: 'Pendiente'
    },
    assignedUser: {
        type: String,
        required: [true, 'El usuario asignado es obligatorio.'],
        trim: true
    }
}, {
    timestamps: true // Genera automáticamente createdAt y updatedAt
});

module.exports = mongoose.model('Task', TaskSchema);