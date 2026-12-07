class User {
    #name; // Atributo privado

    // Constructor: inicializa los atributos del objeto
    constructor(name) {
        this.#name = name;
        this.instancia = function() {};
    }

    // Método normal para obtener el nombre
    getName() {
        return this.#name;
    }

    // Getter: permite obtener el atributo privado
    get name() {
        return this.#name;
    }

    // Setter: permite modificar el atributo privado
    set name(value) {
        if (typeof value !== 'string' || value.trim() === '') {
            throw new Error('Nombre inválido');
        }

        this.#name = value;
    }

    // Método privado
    #login() {
        console.log('Soy un método privado');
    }
}

const u = new User('John');

// Método normal
console.log(u.getName()); // John

// Getter
console.log(u.name); // John

// Setter
u.name = 'Pedro';

console.log(u.name); // Pedro