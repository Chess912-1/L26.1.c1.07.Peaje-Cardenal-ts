export default class Cl_vehiculo {
    _placa = "";
    _tipo = 0;
    constructor(placa, tipo) {
        this.placa = placa;
        this.tipo = tipo;
    }
    set placa(placa) {
        this._placa = placa;
    }
    get placa() {
        return this._placa;
    }
    set tipo(tipo) {
        this._tipo = +tipo;
    }
    get tipo() {
        return this._tipo;
    }
    tarifaAPagar() {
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
