
// aqui se cambia la longitud
let arr = [1,2,3]
arr.length = 0 

console.log(arr)

// eliminar los elementos del cero hasta el ultimo
let arr2 = [1,2,3]
arr2.splice(0,arr2.length)

console.log(arr2)


// combinar arrays 
let arr0 = [9,5,3]
let arr1 = [6,7,8]

let arr_spread = [...arr1, ...arr0]
console.log("spread: ", arr_spread)

let combinados = arr0.concat(arr1)
console.log(combinados)