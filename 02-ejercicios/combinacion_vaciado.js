let frontend = ['HTML', 'CSS', 'JavaScript'];
let backend = ['Python', 'FastAPI', 'PostgreSQL'];

// Combina ambos arrays utilizando concat().
// Combina ambos arrays utilizando el Spread Operator.
// Agrega 'Docker' a un nuevo array utilizando Spread.
// Vacía el array frontend utilizando length.


let combinado = frontend.concat(backend)
let combinado_2 = [...frontend, ...backend, 'docker']

console.log(combinado)
console.log(combinado_2)

frontend.length = 0
console.log(frontend)