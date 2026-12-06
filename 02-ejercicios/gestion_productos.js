const productos = ['Mouse', 'Teclado', 'Monitor']

// Agrega 'Audifonos' al final.
// Agrega 'Notebook' al principio.
// Inserta 'Webcam' en el índice 2.
// Elimina el último producto.
// Elimina el primer producto.
// Obtén el índice de 'Monitor'.
// Comprueba si existe 'Teclado'.

console.log(productos)

productos.push('audifonos')
productos.unshift('notebook')
productos.splice(2,0,'webcam')

console.log(productos)

productos.pop()
productos.shift()

console.log(productos)

console.log(productos.indexOf('Monitor'))
console.log(productos.includes('Teclado'))