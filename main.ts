import readline from "readline";
import { Libro } from "./models/Libro.js";
import { Revista } from "./models/Revista.js";
import { Usuario } from "./models/Usuario.js";


const libro1 = new Libro(1, "Cien años de soledad", "Gabriel García Márquez", 471, "Realismo mágico");
const libro2 = new Libro(2, "El señor de los anillos (Trilogía)", "J. R. R. Tolkien", 389);
const revista1 = new Revista(3, "Un mundo feliz", "Aldous Huxley", 374);


const usuario1 = new Usuario(1, "Ana Pérez");


const materiales = [libro1, libro2, revista1];


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log("\n Bienvenido a la biblioteca interactiva");
    console.log("Seleccione un material para prestar:");
    materiales.forEach((m, index) => {
        console.log(`${index + 1}. ${m.titulo} (${m.disponibilidad ? "Disponible " : "No disponible "})`);
    });
    console.log("0. Salir");
}

function pedirMaterial() {
    mostrarMenu();
    rl.question(" Ingrese el número del material: ", (respuesta) => {
        const opcion = parseInt(respuesta);

        if (opcion === 0) {
            console.log(" Gracias por usar la biblioteca.");
            rl.close();
            return;
        }

        const materialSeleccionado = materiales[opcion - 1];
        if (materialSeleccionado) {
            usuario1.prestar(materialSeleccionado);
            usuario1.mostrarUltimaPrestacion();
        } else {
            console.log(" Opción inválida.");
        }

        pedirMaterial(); 
    });
}


pedirMaterial();
