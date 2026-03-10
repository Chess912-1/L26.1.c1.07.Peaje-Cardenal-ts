import Cl_vehiculo from "./Cl_vehiculo.js";

export default class Cl_peaje {
  private contParticular: number;
  private contTransporte: number;
  private contCarga: number;
  private acumTotal: number;

  constructor() {
    this.contParticular = 0;
    this.contTransporte = 0;
    this.contCarga = 0;
    this.acumTotal = 0;
  }

  procesarVehiculo(v: Cl_vehiculo): void {
    this.acumTotal += v.tarifaAPagar();

    switch (v.tipo) {
      case 1:
        this.contParticular++;
        break;
      case 2:
        this.contTransporte++;
        break;
      case 3:
        this.contCarga++;
        break;
    }
  }

  totalVehiculos(): number {
    return this.contParticular + this.contTransporte + this.contCarga;
  }

  porcentajeParticular(): number {
    if (this.totalVehiculos() === 0) return 0;
    return (this.contParticular * 100) / this.totalVehiculos();
  }

  porcentajeTransporte(): number {
    if (this.totalVehiculos() === 0) return 0;
    return (this.contTransporte * 100) / this.totalVehiculos();
  }

  porcentajeCarga(): number {
    if (this.totalVehiculos() === 0) return 0;
    return (this.contCarga * 100) / this.totalVehiculos();
  }

  montoMunicipio(): number {
    return this.acumTotal * 0.40;
  }
}