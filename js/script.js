// Simulador de compra - Entregable 2 Coderhouse
// Autor: Gonzalo Zulatto
// Fecha: 27/09/2025
// Descripcion: Simulador web de seleccion de producto con calculo de precio final e interaccion via DOM.

// Constante para el impuesto
const IMPUESTO = 0.21;

// Array de productos
const productos = [
  { nombre: "Zapatillas", precio: 15000 },
  { nombre: "Remera", precio: 6000 },
  { nombre: "Pantalon", precio: 12000 }
];

// DOM Elements
const selectProducto = document.getElementById("producto");
const calcularBtn = document.getElementById("calcularBtn");
const resultadoDiv = document.getElementById("resultado");

// Cargar productos al select
function cargarProductos() {
  productos.forEach((producto, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${producto.nombre} - $${producto.precio}`;
    selectProducto.appendChild(option);
  });
}

// Calcular precio con impuesto
function calcularPrecioFinal(precioBase) {
  return precioBase + (precioBase * IMPUESTO);
}

// Mostrar resultado en el DOM
function mostrarResultado(producto, precioFinal) {
  resultadoDiv.innerHTML = `
    Producto: <strong>${producto.nombre}</strong><br>
    Precio base: $${producto.precio}<br>
    Precio final con impuestos: <strong>$${precioFinal.toFixed(2)}</strong>
  `;
}

// Guardar en localStorage
function guardarEnLocalStorage(producto) {
  localStorage.setItem("ultimoProducto", JSON.stringify(producto));
}

// Recuperar si ya se seleccionó algo antes
function cargarDesdeLocalStorage() {
  const guardado = localStorage.getItem("ultimoProducto");
  if (guardado) {
    const producto = JSON.parse(guardado);
    const precioFinal = calcularPrecioFinal(producto.precio);
    mostrarResultado(producto, precioFinal);
  }
}

// Evento de clic en botón
calcularBtn.addEventListener("click", () => {
  const seleccion = selectProducto.value;

  if (seleccion === "") {
    resultadoDiv.textContent = "Por favor, seleccioná un producto.";
    return;
  }

  const producto = productos[parseInt(seleccion)];
  const precioFinal = calcularPrecioFinal(producto.precio);

  mostrarResultado(producto, precioFinal);
  guardarEnLocalStorage(producto);
});

// Inicialización
cargarProductos();
cargarDesdeLocalStorage();