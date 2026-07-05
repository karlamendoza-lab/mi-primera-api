const express = require('express');
const app = express();

// Middleware necesario para recibir datos en formato JSON
app.use(express.json());

const PORT = 3000;

// 1. Datos quemados (Base de datos en memoria)
let estudiantes = [
    { id: 1, nombre: "Ana Gómez", edad: 17, grado: "3er Año" },
    { id: 2, nombre: "Carlos Pérez", edad: 18, grado: "3er Año" }
];

// =======================================================
// 2. ENDPOINTS DE LA API REST
// =======================================================

// GET: Obtener todos los estudiantes
app.get('/estudiantes', (req, res) => {
    res.status(200).json(estudiantes);
});

// GET por ID: Obtener un estudiante específico
app.get('/estudiantes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const estudiante = estudiantes.find(e => e.id === id);
    
    if (!estudiante) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }
    res.status(200).json(estudiante);
});

// POST: Crear un nuevo estudiante
app.post('/estudiantes', (req, res) => {
    const { nombre, edad, grado } = req.body;
    
    if (!nombre || !edad || !grado) {
        return res.status(400).json({ mensaje: "Todos los campos (nombre, edad, grado) son requeridos." });
    }

    const nuevoEstudiante = {
        id: estudiantes.length > 0 ? estudiantes[estudiantes.length - 1].id + 1 : 1,
        nombre,
        edad,
        grado
    };

    estudiantes.push(nuevoEstudiante);
    res.status(201).json(nuevoEstudiante);
});

// PUT: Actualizar un estudiante existente
app.put('/estudiantes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, edad, grado } = req.body;
    
    const indice = estudiantes.findIndex(e => e.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    if (nombre) estudiantes[indice].nombre = nombre;
    if (edad) estudiantes[indice].edad = edad;
    if (grado) estudiantes[indice].grado = grado;

    res.status(200).json(estudiantes[indice]);
});

// DELETE: Eliminar un estudiante
app.delete('/estudiantes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = estudiantes.findIndex(e => e.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    const eliminado = estudiantes.splice(indice, 1);
    res.status(200).json({ mensaje: "Estudiante eliminado con éxito", estudiante: eliminado[0] });
});

// Inicializar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
