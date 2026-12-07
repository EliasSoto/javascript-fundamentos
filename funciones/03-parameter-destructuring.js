
// extraes directamente las propiedades como variables
// aqui agrupamos en un array rest los demas parametros
const usuario = {
    nombre: 'Pedro',
    edad: 25,
    ciudad: 'Santiago'
}

// { nombre, ...rest}
const mostrar = ({ nombre, ...rest}) => {
    console.log(nombre)
    console.log(rest)
}

mostrar(usuario)


