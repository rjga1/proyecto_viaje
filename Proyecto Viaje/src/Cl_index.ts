/**
 * Se requiere una micro-APP que permita registrar la información de
 * busetas que hacen viajes a la playa u otros destinos.
 * De cada buseta se conoce su placa y destino.
 *
 * Restricciones:
 * - Las placas de las busetas no pueden repetirse.
 * - Los destinos de las busetas no pueden repetirse.
 *
 * Se requiere que la micro-APP permita:
 * - Registrar busetas.
 * - Listar busetas.
 * - Validar las restricciones indicadas.
 */

import Cl_controlador from "./Cl_controlador.js";
import Cl_mViajes from "./Cl_mViajes.js";
import Cl_vViajes from "./Cl_vViajes.js";

export default class Cl_index {
  public modelo: Cl_mViajes;
  public vista: Cl_vViajes;
  constructor() {
    this.modelo = new Cl_mViajes();
    this.vista = new Cl_vViajes();
    let controlador = new Cl_controlador(this.modelo, this.vista);
    this.vista.controlador = controlador;
    this.vista.refresh();
  }
}