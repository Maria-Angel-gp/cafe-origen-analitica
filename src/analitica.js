const ventas = require("./datos");

//Función para calcular la venta
function valorVenta(venta){
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas){
    let total = 0;
    for (const venta of ventas){
        total += valorVenta(venta);
    }
    return  total;
}

function unidadesVendidas(ventas){
    let unidades = 0;

    for(const venta of ventas){
        unidades += venta.cantidad;
    }
    return unidades;
}

function ventaMayor(ventas){
    let mayor = null

    for (const venta of ventas){
        if (mayor === null || valorVenta(venta)> valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

function ticketPromedio(ventas){
    let total = 0;
    let contador = 0;

    for (const venta of ventas){
        if (venta.cantidad >0) {
            total += valorVenta(venta);
            contador ++;
        }
    }

    if(contador === 0){
        return 0;
    }
    
    return total / contador;
}

function ventasPorCiudad(ventas, ciudad){
    let total = 0;
    for(const venta of ventas){
        if (venta.ciudad.trim().toLowerCase()=== ciudad.trim().toLowerCase()) {
            total += valorVenta(venta);
        }
    }
    return total;
}


console.log("=== PRUEBAS CON TODAS LAS VENTAS ===");

console.log("Total vendido:", totalVendido(ventas));

console.log("Unidades vendidas:", unidadesVendidas(ventas));

console.log("Venta mayor:", ventaMayor(ventas));

console.log("Ticket promedio:", ticketPromedio(ventas).toFixed(2));

console.log("Ventas en Medellín:", ventasPorCiudad(ventas, "Medellín"));


console.log("=== PRUEBAS CON UNA VENTA ===");

const unaVenta = [ventas[0]];

console.log("Total vendido:", totalVendido(unaVenta));

console.log("Unidades vendidas:", unidadesVendidas(unaVenta));

console.log("Venta mayor:", ventaMayor(unaVenta));

console.log("Ticket promedio:", ticketPromedio(unaVenta).toFixed(2));

console.log("Ventas en Medellín:", ventasPorCiudad(unaVenta, "Medellín"));


console.log("=== PRUEBAS CON ARREGLO VACÍO ===");
const ventasVacias = [];

console.log("Total vendido:", totalVendido(ventasVacias));

console.log("Unidades vendidas:", unidadesVendidas(ventasVacias));

console.log("Venta mayor:", ventaMayor(ventasVacias));

console.log("Ticket promedio:", ticketPromedio(ventasVacias).toFixed(2));

console.log("Ventas en Medellín:", ventasPorCiudad(ventasVacias, "Medellín"));