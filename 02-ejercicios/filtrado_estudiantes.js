
const estudiantes = [
    { nombre: 'Pedro', edad: 22, nota: 5.5 },
    { nombre: 'Juan', edad: 19, nota: 3.8 },
    { nombre: 'Diego', edad: 24, nota: 6.2 },
    { nombre: 'Camila', edad: 20, nota: 4.0 },
    { nombre: 'Maria', edad: 23, nota: 6.8 },
    { nombre: 'Carlos', edad: 21, nota: 3.5 }
]
// Obtén los estudiantes aprobados (nota mayor o igual a 4.0)
let aprobados = estudiantes.filter((estudiante) => estudiante.nota >= 4.0)

//Obtén los estudiantes reprobados
let reprobados = estudiantes.filter((estudiante) => estudiante.nota < 4.0)

// Listar solo las notas
let notas = estudiantes.map((estudiante) => estudiante.nota)

// listas de notas mas nombres
const notas_nombres = estudiantes.map(estudiante => ({
    nombre: estudiante.nombre,
    nota: estudiante.nota
}));

console.log("notas:", notas)
console.log("notas mas nombres:",notas_nombres)
console.log("aprobados:", aprobados)
console.log("reprobados:", reprobados)