export default class Cl_vehiculo {
  private _placa: string = "";
  private _tipo: number = 0;

  constructor(placa: string, tipo: number) {
    this.placa = placa;
    this.tipo = tipo;
  }

  set placa(placa: string) {
    this._placa = placa;
  }

  get placa(): string {
    return this._placa;
  }

  set tipo(tipo: number) {
    this._tipo = +tipo;
  }

  get tipo(): number {
    return this._tipo;
  }

  tarifaAPagar(): number {
    switch (this._tipo) {
      case 1:
        return 10;
      case 2:
        return 20;
      case 3:
        return 50;
      default:
        return 0;
    }
  }
}