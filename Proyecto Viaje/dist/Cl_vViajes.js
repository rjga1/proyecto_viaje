import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
/**
 * Clase de la Vista, maneja la interacción con el HTML.
 * (Anteriormente Cl_vProyectos)
 */
export default class Cl_vViajes extends Cl_vGeneral {
    constructor() {
        // Usa el ID del <section> principal: "viajes"
        super({ formName: "viajes" });
        // Asigna el botón "viajes_btAgregarGrupo" (el ID HTML se mantiene)
        this.btAgregarBuseta = this.crearHTMLButtonElement("btAgregarBuseta", {
            onclick: () => this.agregarBuseta(), // Llama al nuevo método
        });
        // Asigna el <tbody> "viajes_divGruposRegistrados" (el ID HTML se mantiene)
        this.divBusetasRegistradas = this.crearHTMLElement("divGruposRegistrados", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarBusetasRegistradas(), // Llama al nuevo método
        });
    }
    /**
     * Muestra las busetas registradas en la tabla HTML.
     */
    mostrarBusetasRegistradas() {
        var _a;
        this.divBusetasRegistradas.innerHTML = "";
        // Llama al nuevo método del controlador
        let busetas = (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.busetasRegistradas();
        if (!busetas)
            return;
        busetas.forEach((buseta) => {
            // Crea la fila de la tabla simple
            this.divBusetasRegistradas.innerHTML += `<tr>
            <td>${buseta.placa}</td>
            <td>${buseta.destino}</td>
        </tr>`;
        });
    }
    /**
     * Pide los datos al usuario para agregar una nueva buseta.
     */
    agregarBuseta() {
        let placa = prompt("Ingrese la placa de la buseta:");
        if (!placa)
            return;
        let destino = prompt("Ingrese el destino de la buseta:");
        if (!destino)
            return;
        // Envía los datos al controlador (nuevo método)
        this.controlador.agregarBuseta({
            busetaData: {
                placa: placa,
                destino: destino,
            },
            callback: (error) => {
                if (error) {
                    alert(error); // Muestra el error de validación
                }
                this.refresh(); // Refresca la lista de busetas
            },
        });
    }
}
