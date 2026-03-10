import Cl_vehiculo from "./Cl_vehiculo.js";
import Cl_peaje from "./Cl_peaje.js";
let vehiculo1 = new Cl_vehiculo("KBS11E", 1);
let vehiculo2 = new Cl_vehiculo("XXES12", 2);
let vehiculo3 = new Cl_vehiculo("YXZQE1", 3);
let vehiculo4 = new Cl_vehiculo("KBS23E", 1);
let peaje = new Cl_peaje();
peaje.procesarVehiculo(vehiculo1);
peaje.procesarVehiculo(vehiculo2);
peaje.procesarVehiculo(vehiculo3);
peaje.procesarVehiculo(vehiculo4);
let body = document.getElementById("body");
if (body) {
    body.innerHTML += `<br>Vehículo con placa ${vehiculo1.placa} su tarifa a pagar ${vehiculo1.tarifaAPagar()} Bs`;
    body.innerHTML += `<br>Vehículo con placa ${vehiculo2.placa} su tarifa a pagar ${vehiculo2.tarifaAPagar()} Bs`;
    body.innerHTML += `<br>Vehículo con placa ${vehiculo3.placa} su tarifa a pagar ${vehiculo3.tarifaAPagar()} Bs`;
    body.innerHTML += `<br>Vehículo con placa ${vehiculo4.placa} su tarifa a pagar ${vehiculo4.tarifaAPagar()} Bs`;
    body.innerHTML += `<br><br>Porcentaje de vehículo tipo particular ${peaje.porcentajeParticular()}%`;
    body.innerHTML += `<br>Porcentaje de vehículo tipo transporte ${peaje.porcentajeTransporte()}%`;
    body.innerHTML += `<br>Porcentaje de vehículo tipo carga ${peaje.porcentajeCarga()}%`;
    body.innerHTML += `<br><br>Monto total para el municipio: ${peaje.montoMunicipio()} Bs`;
}
