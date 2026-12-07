const productos = [
    { nombre: 'Mouse', precio: 15000 },
    { nombre: 'Monitor', precio: 120000 },
    { nombre: 'Teclado', precio: 25000 }
];

const total = productos.reduce((acumulador, producto) => {
    return acumulador + producto.precio;
}, 0);

console.log(total);