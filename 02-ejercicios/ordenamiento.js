const productos = [
    { nombre: 'Mouse', precio: 15000 },
    { nombre: 'Monitor', precio: 120000 },
    { nombre: 'Teclado', precio: 25000 },
    { nombre: 'Webcam', precio: 10000 },
    { nombre: 'Audifonos', precio: 35000 }
]

// Ordena los productos del más barato al más caro.
productos.sort((producto_a, producto_b) => producto_a.precio - producto_b.precio)
console.log(productos)

// Ordena los productos del más caro al más barato.
productos.reverse()
console.log(productos)

// Ordena los productos alfabéticamente por nombre.
productos.sort((producto_a, producto_b) => producto_a.nombre.localeCompare(producto_b.nombre))
console.log(productos)
