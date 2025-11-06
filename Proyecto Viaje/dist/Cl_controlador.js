import Cl_mBuseta from "./Cl_mBuseta.js"; // Importa el nuevo modelo/interfaz
/**
 * Clase Controlador, conecta el Modelo y la Vista.
 */
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    /**
     * Pasa los datos de la vista al modelo para agregar una nueva buseta.
     */
    agregarBuseta({ busetaData, callback, }) {
        this.modelo.agregarBuseta({
            // Crea la instancia del modelo de la buseta
            buseta: new Cl_mBuseta(busetaData),
            callback: (error) => {
                callback(error);
            },
        });
    }
    /**
     * Pide la lista de busetas al modelo.
     */
    busetasRegistradas() {
        return this.modelo.listar();
    }
}
