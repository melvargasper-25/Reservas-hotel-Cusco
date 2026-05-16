// VARIABLES GENERALES
let simples = 0;
let dobles = 0;
let suites = 0;
let familiares = 0;

let recaudacionTotal = 0;

function ejecutar()
{
    // VARIABLES TIPO DE HABITACION
    let tipo = prompt(
        "Seleccione el tipo de habitación:" +
        "\n1. Simple = S/100" +
        "\n2. Doble = S/180" +
        "\n3. Suite = S/300" +
        "\n4. Familiar = S/400"
    );
    let habitacion = "";
    let precio = 0;

    //Condicion
    if (tipo == "1")
    {
        habitacion = "Simple";
        precio = 100;

        simples = simples + 1;
    }
    else if (tipo == "2")
    {
        habitacion = "Doble";
        precio = 180;

        dobles = dobles + 1;
    }
    else if (tipo == "3")
    {
        habitacion = "Suite";
        precio = 300;

        suites = suites + 1;
    }
    else if (tipo == "4")
    {
        habitacion = "Familiar";
        precio = 400;

        familiares = familiares + 1;
    }

    // VARIABLES NOCHES
    let noches = parseInt(prompt("Ingrese la cantidad de noches"));

    let descuentoNoches = 0;

    // Condicion descuento por noche
    if (noches >= 5)
    {
        descuentoNoches = 0.10;
    }
    else
    {
        descuentoNoches = 0;
    }

    // VARIABLE MES
    let mes = prompt("Ingrese el mes de reserva");
    let descuentoMes = 0;

   // Condicion de descuento por nmes
    if (mes == "enero" || mes == "febrero")
    {
        descuentoMes = 0.10;
    }
    else if (mes == "julio")
    {
        descuentoMes = 0;
    }
    else
    {
        descuentoMes = 0.05;
    }

    // DESCUENTO TOTAL
    let descuentoTotal = 0;

          descuentoTotal = descuentoMes + descuentoNoches;



    // CÁLCULOS
    let subtotal = 0;
    let total = 0;

        subtotal = precio * noches;

        total = subtotal - (subtotal * descuentoTotal);

        recaudacionTotal = recaudacionTotal + total;



    // RESULTADOS
    alert(
        "----- RESERVA HOTEL CUSCO -----" +
        "\nHabitación: " + habitacion +
        "\nNoches: " + noches +
        "\nMes: " + mes +
        "\nSubtotal: S/ " + subtotal +
        "\nDescuento por mes: " + (descuentoMes * 100) + "%" +
        "\nDescuento por noches: " + (descuentoNoches * 100) + "%" +
        "\nTotal a pagar: S/ " + total
    );



    // PREGUNTAR SI QUIERE CONTINUAR
    let continuar = prompt("¿Desea hacer otra reserva? si / no");

    if (continuar == "si")
    {
        ejecutar();
    }
    else
    {
        // REPORTE GENERAL
        alert(
            "----- REPORTE GENERAL -----" +
            "\nHabitaciones Simples: " + simples +
            "\nHabitaciones Dobles: " + dobles +
            "\nHabitaciones Suites: " + suites +
            "\nHabitaciones Familiares: " + familiares +
            "\nRecaudación Total: S/ " + recaudacionTotal
        );
    }
}