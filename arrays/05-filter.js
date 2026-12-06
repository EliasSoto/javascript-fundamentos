
const usuarios = [
    { edad: 17, nombre: 'Pedro' },
    { edad: 13, nombre: 'Juan' },
    { edad: 25, nombre: 'Diego' },
    { edad: 32, nombre: 'Camila' },
];

// funcion flecha (parametros) => (lo que retorna)
const mayores = usuarios.filter(usuario => usuario.edad > 17)

console.log(mayores)