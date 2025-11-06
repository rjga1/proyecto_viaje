import Cl_mBuseta, { iBuseta } from "./Cl_mBuseta.js"; // Importa el nuevo modelo/interfaz
import Cl_mViajes from "./Cl_mViajes.js";
import Cl_vViajes from "./Cl_vViajes.js";

/**
 * Clase Controlador, conecta el Modelo y la Vista.
 */
export default class Cl_controlador {
  public modelo: Cl_mViajes;
  public vista: Cl_vViajes;

  constructor(modelo: Cl_mViajes, vista: Cl_vViajes) {
    this.modelo = modelo;
    this.vista = vista;
  }

  /**
   * Pasa los datos de la vista al modelo para agregar una nueva buseta.
   */
  agregarBuseta({
    busetaData,
    callback,
  }: {
    busetaData: iBuseta;
    callback: Function;
  }): void {
    this.modelo.agregarBuseta({ // Llama al nuevo método del modelo
      // Crea la instancia del modelo de la buseta
      buseta: new Cl_mBuseta(busetaData),
      callback: (error: string | false) => {
        callback(error);
      },
    });
  }

  /**
   * Pide la lista de busetas al modelo.
   */
  busetasRegistradas(): iBuseta[] {
    return this.modelo.listar();
  }
}