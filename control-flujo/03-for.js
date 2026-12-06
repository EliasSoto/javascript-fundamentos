
// sintaxis del for
for (let i = 0; i < 10; i++) {
    console.log("numero: ", i + 1)
}

// elegir un elemento de una lista
let elementos = [1,2,3,4]
console.log("impresion del elemento seleccionado: " + elementos[2])

// for of sirve para recorrer elementos
for (let elemento of elementos) {
    console.log(elemento)
}

// recorrido alternativo de una lista
console.log("impresion alternativa")
for (let i = 0; i < elementos.length; i++) {
    console.log(elementos[i])
}