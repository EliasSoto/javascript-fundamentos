class User {
    constructor(name) {
        this.name = name;
    }

    login() {
        console.log(`${this.name} inició sesión`);
    }
}

class Admin extends User {
    constructor(name, role) {
        super(name);
        this.role = role;
    }

    eliminarUsuario() {
        console.log('Usuario eliminado');
    }
}

const admin = new Admin('John', 'Administrador');

admin.login();
admin.eliminarUsuario();