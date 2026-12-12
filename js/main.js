// Inventario del Mercader de Incordia
// Cada producto controla sus propias existencias.
class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    vender(cantidad) {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            return "Ingresá una cantidad entera mayor que cero.";
        }
        if (cantidad > this.stock) {
            return `Stock insuficiente. Unidades disponibles: ${this.stock}.`;
        }

        this.stock -= cantidad;
        const total = this.precio * cantidad;
        return `Venta de ${this.nombre} (x${cantidad}) por ${total} de oro. Stock restante: ${this.stock}.`;
    }

    describir() {
        return `${this.id}. ${this.nombre} | Precio: ${this.precio} de oro | Stock: ${this.stock}`;
    }
}

// Los cinco artículos de la entrega anterior ahora tienen precio y stock.
const pocionVida = new Producto(1, "poción de vida", 50, 10);
const mapaReino = new Producto(2, "mapa del reino", 120, 3);
const amuletoLunar = new Producto(3, "amuleto lunar", 300, 2);
const cristalLuna = new Producto(4, "cristal de luna", 180, 5);
const pergaminoAntiguo = new Producto(5, "pergamino antiguo", 75, 8);

const inventarioMercader = [pocionVida, mapaReino, amuletoLunar, cristalLuna, pergaminoAntiguo];

// Cada consulta queda registrada en la consola.
function mostrar(mensaje) {
    console.log(mensaje);
    alert(mensaje);
}

// map transforma los productos en líneas de texto para el reporte.
function listarInventario(lista) {
    if (lista.length === 0) return "No hay productos disponibles.";
    const lineas = lista.map(producto => producto.describir());
    return lineas.join("\n");
}

// find devuelve el producto elegido para consultarlo o venderlo.
function elegirProducto(lista) {
    const consulta = prompt(listarInventario(lista) + "\n\nIngresá el ID o el nombre del producto.");
    if (consulta === null) return;

    const texto = consulta.trim().toLowerCase();
    const producto = lista.find(item => String(item.id) === texto || item.nombre === texto);
    if (!producto) mostrar("No se encontró el producto.");
    return producto;
}

// filter genera una lista con los artículos que quedan en stock.
function consultarDisponibles(lista) {
    const disponibles = lista.filter(producto => producto.stock > 0);
    mostrar("Productos disponibles\n" + listarInventario(disponibles));
}

// reduce acumula el valor de todas las unidades que quedan.
function calcularValor(lista) {
    return lista.reduce((total, producto) => total + producto.precio * producto.stock, 0);
}

function registrarVenta(lista) {
    const producto = elegirProducto(lista);
    if (!producto) return;

    const cantidad = prompt(producto.describir() + "\n¿Cuántas unidades querés vender?");
    if (cantidad !== null) mostrar(producto.vender(Number(cantidad)));
}

// El menú trabaja siempre con las mismas instancias de Producto.
function atenderMercado(lista) {
    const menu = `Mercado de Incordia
1. Ver inventario completo
2. Buscar por ID o nombre
3. Ver productos disponibles
4. Consultar valor total del stock
5. Registrar una venta
0. Cerrar el mercado`;

    while (true) {
        const opcion = prompt(menu);
        if (opcion === null || opcion.trim() === "0") break;

        switch (opcion.trim()) {
            case "1":
                mostrar(listarInventario(lista));
                break;
            case "2": {
                const producto = elegirProducto(lista);
                if (producto) mostrar(producto.describir());
                break;
            }
            case "3":
                consultarDisponibles(lista);
                break;
            case "4":
                mostrar(`Valor del inventario: ${calcularValor(lista)} monedas de oro.`);
                break;
            case "5":
                registrarVenta(lista);
                break;
            default:
                mostrar("Elegí una opción del 0 al 5.");
        }
    }
    mostrar(`Cierre del mercado\n${listarInventario(lista)}\nValor final: ${calcularValor(lista)} monedas de oro.`);
}

atenderMercado(inventarioMercader);
