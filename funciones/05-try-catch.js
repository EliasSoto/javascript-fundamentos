// manejo de errores
const dividir = (a, b) => {
    if (b === 0) {
        throw new Error('No se puede dividir por cero');
    }

    return a / b;
};

try {
    const resultado = dividir(10, 0);
    console.log(resultado);

} catch (error) {
    console.log('Error:', error.message);

} finally {
    console.log('Operación finalizada');
}