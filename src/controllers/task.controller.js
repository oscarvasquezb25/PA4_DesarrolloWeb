const Task = require('../models/task.model');

// 1. Crear Tarea (Create)
exports.createTask = async (req, res) => {
    try {
        const newTask = new Task(req.body);
        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(400).json({ message: 'Error al registrar la tarea.', error: error.message });
    }
};

// 2. Obtener tareas con filtros condicionales (Read con Filtros)
exports.getTasks = async (req, res) => {
    try {
        const { assignedUser, status, priority } = req.query;
        let queryFilters = {};

        if (assignedUser) queryFilters.assignedUser = assignedUser;
        if (status) queryFilters.status = status;
        if (priority) queryFilters.priority = priority;

        const tasks = await Task.find(queryFilters);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error al consultar las tareas.', error: error.message });
    }
};

// 3. Obtener una sola tarea por ID (Read Single)
exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Tarea no encontrada.' });
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'ID inválido o error de servidor.', error: error.message });
    }
};

// 4. Actualizar Tarea por ID (Update)
exports.updateTask = async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true } // Retorna el nuevo documento y valida los enums
        );
        if (!updatedTask) return res.status(404).json({ message: 'Tarea no encontrada para actualizar.' });
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar la tarea.', error: error.message });
    }
};

// 5. Eliminar Tarea por ID (Delete)
exports.deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) return res.status(404).json({ message: 'Tarea no encontrada para eliminar.' });
        res.status(200).json({ message: 'Tarea eliminada exitosamente del sistema.' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la tarea.', error: error.message });
    }
};