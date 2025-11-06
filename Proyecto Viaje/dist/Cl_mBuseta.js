// Clase para el modelo de una Buseta
// (Reemplaza a Cl_mGrupoBusetas)
export default class Cl_mBuseta {
    constructor({ placa = "", destino = "", }) {
        this._placa = "";
        this._destino = "";
        this.placa = placa;
        this.destino = destino;
    }
    // Setters y Getters
    set placa(placa) {
        // Almacena la placa en mayúsculas y sin espacios extra
        this._placa = placa.trim().toUpperCase();
    }
    get placa() {
        return this._placa;
    }
    set destino(destino) {
        // Almacena el destino en mayúsculas y sin espacios extra
        this._destino = destino.trim().toUpperCase();
    }
    get destino() {
        return this._destino;
    }
    // Devuelve el objeto JSON
    toJSON() {
        return {
            placa: this._placa,
            destino: this._destino,
        };
    }
}
