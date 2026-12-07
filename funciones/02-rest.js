const mostrar = (a, b, ...rest) => {
    console.log(a);
    console.log(b);
    console.log(rest);
};

mostrar(10, 20, 30, 40, 50);

//rest lo que hace es agrupar, spread expande el mismo objeto