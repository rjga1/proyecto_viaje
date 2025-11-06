// Interfaz para una buseta individual
export interface iBuseta {
  placa: string;
  destino: string;
}

// Clase para el modelo de una Buseta
// (Reemplaza a Cl_mGrupoBusetas)
export default class Cl_mBuseta {
  _placa: string = "";
  _destino: string = "";

  constructor({
    placa = "",
    destino = "",
  }: iBuseta) {
    this.placa = placa;
    this.destino = destino;
  }

  // Setters y Getters
  set placa(placa: string) {
    // Almacena la placa en mayúsculas y sin espacios extra
    this._placa = placa.trim().toUpperCase();
  }
  get placa() {
    return this._placa;
  }

  set destino(destino: string) {
    // Almacena el destino en mayúsculas y sin espacios extra
    this._destino = destino.trim().toUpperCase();
  }
  get destino() {
    return this._destino;
  }

  // Devuelve el objeto JSON
  toJSON(): iBuseta {
    return {
      placa: this._placa,
      destino: this._destino,
    };
  }
}