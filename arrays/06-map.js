
const usuarios = [
    { edad: 17, nombre: 'Pedro' },
    { edad: 13, nombre: 'Patrick' },
    { edad: 25, nombre: 'Diego' },
    { edad: 32, nombre: 'Camila' },
];

const lista = usuarios
    .filter(usuario => usuario.edad > 18)
    .map(usuario => `<li>${usuario.nombre}</li>`)

const html = `<ol>${lista.join(' ')}</ol>`
console.log(lista)
console.log(html)

document.getElementById('lista').innerHTML = html;