function validar_numero(callback) {
    let dato = prompt("Ingrese un numero:");
    if (!isNaN(dato) && dato !== null && dato.trim() !== "") {
        callback("El dato ingresado es valido");
    } else {
        callback("Caracteres ingresados incorrectos");
    }
}

function calcular_y_avisar_despues(numero, callback) {
    let suma = 0;

    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) {
            suma += i;
        }
    }

    setTimeout(() => {
        callback(suma);
    }, 5000);
}

function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
    let suma = 0;
    let total = 0;

    for (let i = 1; i <= numero; i++) {
        suma += i;
        total += suma;
    }

    if (total < 1000) {
        callback(`La suma sucesivas de ${numero} es ${total}`);
    } else {
        callback_error(`El numero ${numero} sobrepasa el objetivo. Resultado obtenido: ${total}`);
    }
}

//Ejercicio 1
validar_numero(function (mensaje) {
    console.log(mensaje);
})

//Ejercicio 2
calcular_y_avisar_despues(7, function (resultado) {
    console.log(`El valor de la sumatoria es ${resultado}. Este resultado se obtuvo hace 5 segundos`);  
});

//Ejercicio 3
calcular_y_avisar_dependiendo(5,
    function (mensajeExito) {
        console.log(mensajeExito);
    },
    function (mensajeError) {
        console.log(mensajeError);
    }
);

calcular_y_avisar_dependiendo(50,
    function (mensajeExito) {
        console.log(mensajeExito);
    },
    function (mensajeError) {
        console.log(mensajeError);
    }
);