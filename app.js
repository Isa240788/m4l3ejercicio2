'use strict';

// Array para almacenar los números ingresados
let lista = [];

/**
 * Solicita un número al usuario mediante SweetAlert2
 * y valida que sea un valor numérico válido.
 *
 * @param {number} contador Número de orden solicitado
 * @returns {number} Número ingresado por el usuario
 */
async function pedirNumero(contador) {

    const { value } = await Swal.fire({
        title: `Ingrese número ${contador}`,
        input: 'number',
        inputAttributes: {
            step: 'any'
        },
        allowOutsideClick: false,
        allowEscapeKey: false,
        inputValidator: (value) => {
            if (value === '' || value === null) {
                return 'Debe ingresar un número';
            }
            if (isNaN(value)) {
                return 'Solo se permiten números válidos';
            }
            if (!isFinite(value)) {
                return 'El número ingresado no es válido';
            }
        }
    });

    return parseFloat(value);
}

/**
 * Función principal del programa
 */
async function main() {

    // Limpia el arreglo antes de iniciar
    lista = [];

    await Swal.fire(
        'Ingrese 3 números',
        'El sistema determinará el menor y el mayor',
        'info'
    );

    // Solicitud de datos
    for (let i = 0; i < 3; i++) {
        let num = await pedirNumero(i + 1);
        lista.push(num);
    }

    // Ordenamiento burbuja
    let n;
    do {
        n = 0;
        for (let i = 1; i < lista.length; i++) {
            if (lista[i - 1] > lista[i]) {
                let temp = lista[i - 1];
                lista[i - 1] = lista[i];
                lista[i] = temp;
                n = i;
            }
        }
    } while (n !== 0);

    // Mostrar resultados
    const resultado = document.getElementById("resultado");

    if (lista[0] === lista[lista.length - 1]) {
        resultado.textContent = "Los 3 números son iguales";
    } else {
        resultado.innerHTML = `
            El menor de los números es <b>${lista[0]}</b><br><br>
            El mayor de los números es <b>${lista[lista.length - 1]}</b>
        `;
    }
}

// Ejecutar programa
main();

// Botón para reiniciar el programa
const botonReiniciar = document.getElementById("reiniciar");

botonReiniciar.addEventListener("click", () => {
    // Limpiar el array
    lista = [];

    // Limpiar resultado
    document.getElementById("resultado").textContent = "";

    // Ejecutar de nuevo
    main();
});
