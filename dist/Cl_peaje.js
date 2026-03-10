export default class Cl_peaje {
    contParticular;
    contTransporte;
    contCarga;
    acumTotal;
    constructor() {
        this.contParticular = 0;
        this.contTransporte = 0;
        this.contCarga = 0;
        this.acumTotal = 0;
    }
    procesarVehiculo(v) {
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
    totalVehiculos() {
        return this.contParticular + this.contTransporte + this.contCarga;
    }
    porcentajeParticular() {
        if (this.totalVehiculos() === 0)
            return 0;
        return (this.contParticular * 100) / this.totalVehiculos();
    }
    porcentajeTransporte() {
        if (this.totalVehiculos() === 0)
            return 0;
        return (this.contTransporte * 100) / this.totalVehiculos();
    }
    porcentajeCarga() {
        if (this.totalVehiculos() === 0)
            return 0;
        return (this.contCarga * 100) / this.totalVehiculos();
    }
    montoMunicipio() {
        return this.acumTotal * 0.40;
    }
}
