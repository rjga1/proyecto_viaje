import Cl_mBuseta, { iBuseta } from "./Cl_mBuseta.js";

/**
 * Clase principal del modelo, maneja la lista de busetas.
 * (Anteriormente Cl_mProyectos)
 */
export default class Cl_mViajes {
  // Ahora almacena una lista de busetas individuales
  private busetas: Cl_mBuseta[] = [];

  /**
   * Agrega una buseta a la lista, validando placas y destinos.
   */
  agregarBuseta({
    buseta,
    callback,
  }: {
    buseta: Cl_mBuseta;
    callback: (error: string | false) => void;
  }): void {
    
    // 1. Validar placa repetida
    const placaRepetida = this.busetas.find(
      (b) => b.placa === buseta.placa
    );
    if (placaRepetida) {
      callback(`La placa ${buseta.placa} ya está registrada.`);
      return;
    }

    // 2. Validar destino repetido
    const destinoRepetido = this.busetas.find(
      (b) => b.destino === buseta.destino
    );
    if (destinoRepetido) {
      callback(`El destino ${buseta.destino} ya está asignado a otra buseta.`);
      return;
    }

    // Si todo está bien, agregar la buseta
    this.busetas.push(buseta);
    callback(false);
  }

  /**
   * Devuelve la lista de busetas registradas.
   */
  listar(): iBuseta[] {
    let busetas: iBuseta[] = [];
    this.busetas.forEach((b) => busetas.push(b.toJSON()));
    return busetas;
  }
}