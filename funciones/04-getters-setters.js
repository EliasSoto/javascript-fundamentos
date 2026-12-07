// getter
const usuario1 = {
    nombre: 'Kenni',
    apellido: 'Ragh',

    get nombreCompleto() {
        return `${this.nombre} ${this.apellido}`;
    }
}

console.log(usuario1.nombreCompleto)


// setter
const usuario = {
    edad: 25,

    set nuevaEdad(valor) {
        if (valor >= 0) {
            this.edad = valor;
        }
    }
}

usuario.nuevaEdad = 30
console.log(usuario.edad)

usuario.nuevaEdad = -10;
console.log(usuario.edad)