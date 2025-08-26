# Biblioteca POO en TypeScript



## Investigación

### 1. Diferencia entre `extends` e `implements`

- **`extends`**: Se utiliza cuando una **clase hereda de otra clase**. La clase hija obtiene atributos y métodos de la clase padre y puede sobrescribirlos o ampliarlos.
- **`implements`**: Se utiliza cuando una **clase cumple un contrato definido por una interfaz**. La interfaz define qué métodos y propiedades debe tener la clase, pero no su implementación.

**Ejemplo:**
```ts
interface Animal {
  nombre: string;
  hacerSonido(): void;
}

class SerVivo {
  respirar() {
    console.log("Respirando...");
  }
}

class Perro extends SerVivo implements Animal {
  nombre: string;
  constructor(nombre: string) {
    super();
    this.nombre = nombre;
  }

  hacerSonido() {
    console.log("Guau 🐶");
  }
}

####2. Ventajas del tipado fuerte

Detecta errores en tiempo de compilación antes de ejecutar el programa.
Mejora el autocompletado y documentación en editores.
Hace el código más legible y mantenible.
Evita pasar tipos incorrectos a funciones o propiedades.

#####3. Clase abstracta

Una clase abstracta no puede instanciarse directamente.
Sirve como modelo base para que otras clases hereden de ella.
Puede contener métodos abstractos (sin implementación) y métodos normales.
Obliga a las clases hijas a implementar los métodos abstractos.


######4.. Uso de getters y setters

Permiten controlar el acceso a propiedades privadas.
Facilitan validaciones antes de modificar un valor.
Mejoran la seguridad y consistencia de los datos.


. Ejemplos de tipado de funciones
a Parámetros obligatorios y opcionales
function saludar(nombre: string, saludo?: string): string {
  return `${saludo ?? "Hola"}, ${nombre}`;
}

console.log(saludar("Ana"));             // "Hola, Ana"
console.log(saludar("Ana", "Buenas"));   // "Buenas, Ana"

b Función que devuelve una Promise
function obtenerUsuario(id: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Usuario con ID: ${id}`);
    }, 1000);
  });
}

obtenerUsuario(1).then(console.log);
// "Usuario con ID: 1"