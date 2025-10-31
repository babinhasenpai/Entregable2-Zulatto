
const contenedorProductos = document.querySelector("#productos");
const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const cartIcon = document.querySelector("#cart-icon");
const cartList = document.querySelector("#cart-list");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const totalMini = document.querySelector("#total-mini");
const carritoAside = document.querySelector("#carrito");
const btnVaciar = document.querySelector("#btn-vaciar");
const btnComprar = document.querySelector("#btn-comprar");
const inputSearch = document.querySelector("#search");
const selectEnvio = document.querySelector("#envio");
const inputDescuento = document.querySelector("#descuento");

let productos = [];

// ✅ Cargar productos desde JSON
async function cargarProductos() {
  try {
    const response = await fetch("./data/productos.json");
    productos = await response.json();
    renderProductos(productos);
  } catch (error) {
    console.error("Error al cargar los productos:", error);
  }
}

// 🧩 Render dinámico de productos
function renderProductos(lista) {
  contenedorProductos.innerHTML = "";
  if (lista.length === 0) {
    contenedorProductos.innerHTML = `<p>No se encontraron productos.</p>`;
    return;
  }

  lista.forEach((prod) => {
    const card = document.createElement("div");
    card.className = "producto";
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p class="precio">$${prod.precio.toLocaleString("es-AR")}</p>
      <button data-id="${prod.id}">Agregar al carrito</button>
    `;
    contenedorProductos.appendChild(card);
  });

  document.querySelectorAll(".producto button").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      agregarAlCarrito(id);
    })
  );
}

// 🛒 Carrito
function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  const item = carrito.find((p) => p.id === id);

  item ? item.cantidad++ : carrito.push({ ...producto, cantidad: 1 });
  actualizarCarrito();

  Swal.fire({
    toast: true,
    position: "top-end",
    icon: "success",
    title: `${producto.nombre} agregado`,
    showConfirmButton: false,
    timer: 1200,
  });
}

function actualizarCarrito() {
  cartList.innerHTML = "";
  carrito.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toLocaleString("es-AR")}
      <button class="remove" data-id="${item.id}">❌</button>
    `;
    cartList.appendChild(li);
  });

  document.querySelectorAll(".remove").forEach((btn) =>
    btn.addEventListener("click", (e) => eliminarItem(parseInt(e.target.dataset.id)))
  );

  const subtotal = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  const envio = parseInt(selectEnvio.value) || 0;
  let total = subtotal + envio;

  if (inputDescuento.value.toUpperCase() === "CODER10") total *= 0.9;

  cartTotal.textContent = carrito.length
    ? `Total: $${total.toLocaleString("es-AR")}`
    : "";

  cartCount.textContent = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  totalMini.textContent = carrito.length ? `$${total.toLocaleString("es-AR")}` : "";
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function eliminarItem(id) {
  const index = carrito.findIndex((i) => i.id === id);
  carrito.splice(index, 1);
  actualizarCarrito();
}

btnVaciar.addEventListener("click", () => {
  carrito.length = 0;
  actualizarCarrito();
  Swal.fire("Carrito vacío", "", "info");
});

btnComprar.addEventListener("click", () => {
  if (!carrito.length) {
    Swal.fire("Tu carrito está vacío", "", "warning");
    return;
  }

  Swal.fire({
    title: "Compra exitosa 🎉",
    text: "Tu pedido será procesado en breve.",
    icon: "success",
  });

  carrito.length = 0;
  actualizarCarrito();
});

// 🔎 Buscador
inputSearch.addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();
  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(texto)
  );
  renderProductos(filtrados);
});

// 🚚 Actualizar total cuando cambia envío o cupón
selectEnvio.addEventListener("change", actualizarCarrito);
inputDescuento.addEventListener("input", actualizarCarrito);

// Mostrar/Ocultar carrito
cartIcon.addEventListener("click", () => {
  carritoAside.classList.toggle("oculto");
});

// Inicializar app
cargarProductos();
actualizarCarrito();
