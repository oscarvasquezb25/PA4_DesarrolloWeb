const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');

/**
 * @swagger
 * components:
 * schemas:
 * Task:
 * type: object
 * required:
 * - title
 * - assignedUser
 * properties:
 * id:
 * type: string
 * description: ID autogenerado por MongoDB.
 * title:
 * type: string
 * description: Título descriptivo de la tarea.
 * description:
 * type: string
 * description: Detalle de las actividades a realizar.
 * priority:
 * type: string
 * enum: [Baja, Media, Alta]
 * status:
 * type: string
 * enum: [Pendiente, En Progreso, Completada]
 * assignedUser:
 * type: string
 * description: Nombre o identificador del colaborador asignado.
 */

/**
 * @swagger
 * /api/tasks:
 * post:
 * summary: Registra una nueva tarea en TaskFlow Solutions
 * tags: [Tasks]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Task'
 * responses:
 * 201:
 * description: Tarea creada exitosamente.
 * 400:
 * description: Datos de entrada inválidos.
 * get:
 * summary: Obtiene y filtra la lista de tareas
 * tags: [Tasks]
 * parameters:
 * - in: query
 * name: assignedUser
 * schema:
 * type: string
 * description: Filtrar por usuario asignado
 * - in: query
 * name: status
 * schema:
 * type: string
 * description: Filtrar por estado actual
 * - in: query
 * name: priority
 * schema:
 * type: string
 * description: Filtrar por nivel de prioridad
 * responses:
 * 200:
 * description: Lista de tareas recuperada con éxito.
 */
router.route('/')
    .post(taskController.createTask)
    .get(taskController.getTasks);

/**
 * @swagger
 * /api/tasks/{id}:
 * get:
 * summary: Busca una tarea específica por su ID
 * tags: [Tasks]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema:
 * type: string
 * responses:
 * 200:
 * description: Detalles de la tarea solicitada.
 * 404:
 * description: Tarea no encontrada.
 * put:
 * summary: Modifica los parámetros de una tarea existente
 * tags: [Tasks]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema:
 * type: string
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Task'
 * responses:
 * 200:
 * description: Tarea actualizada con éxito.
 * 440:
 * description: Fallo en validación de datos.
 * delete:
 * summary: Remueve de forma definitiva una tarea del sistema
 * tags: [Tasks]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema:
 * type: string
 * responses:
 * 200:
 * description: Confirmación de eliminación.
 */
router.route('/:id')
    .get(taskController.getTaskById)
    .put(taskController.updateTask)
    .delete(taskController.deleteTask);

module.exports = router;