class ClienteModelo{
    constructor(nombre, apellido, roll){
        this.nombre = dato_nombre;
        this.apellido = dato_apellido;
        this.rol = dato_rol;

        get_nombre(){
            return this.nombre;
        }
        get_apellido(){
            return this.apellido;
        }
        get_rol(){
            return this.rol;
        }

        set_nombre(nuevo_dato){
            this.nombre = nuevo_dato;
        }
        set_apellido(nuevo_dato){
            this.apellido = nuevo_dato;
        }
        set_rol(nuevo_dato){
            this.roll = nuevo_dato;
        }
    }
}