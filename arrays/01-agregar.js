const letras = ['a', 'b', 'c']

// agregar al final
letras.push('d')

// agregar al principio
letras.unshift('0')

//agregar en un indice o eliminar array.splice(indice, cantidadAEliminar, elementoAInsertar);
letras.splice(2,0, 'z')

console.log(letras)

// para eliminar el ultimo 
letras.pop()

// para eliminar al principio
letras.shift()

console.log(letras)

// buscar desde el inicio el lastIndexOF busca desde el final
console.log("busqueda:", letras.indexOf("b"))

// verifica si el elemento se encuentra en la lista
console.log("busqueda:", letras.includes("b"))