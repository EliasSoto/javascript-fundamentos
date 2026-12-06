const tecnologias = 'Python,JavaScript,Docker,React';
const fecha = '2026-12-06';

// Convierte el string tecnologias en un array.
// Convierte ese array en un string separado por espacios.
// Separa la fecha en año, mes y día.
// Transforma la fecha al formato 06/12/2026.

let arr = tecnologias.split(',')
console.log(arr)

let separado = arr.join(' ')
console.log(separado)

let fecha_separada = fecha.split('-')
console.log(fecha_separada)

let fecha_formato = fecha_separada.join('/')
console.log(fecha_formato)