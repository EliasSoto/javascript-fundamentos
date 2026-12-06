let tiene_agua = true 
let encendida = false
let temperatura = 0

if (tiene_agua === true) {
    encendida = true
    console.log("Hervidor encendido")
} else {
    console.log("Cargue de agua el hervidor")
}

while (encendida === true) {
    console.log("Hirviendo... temperatura a:", temperatura)
    temperatura += 25
    if (temperatura === 100) {
        encendida = false
        console.log("Agua hervida... temperatura a:", temperatura)
    }
}

console.log("nivel agua:", tiene_agua,"encendida:",encendida,"temperatura:", temperatura)