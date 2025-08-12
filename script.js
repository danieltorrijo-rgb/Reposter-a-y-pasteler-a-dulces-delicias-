const productos = [
    { id: 1, nombre: "Pastel de Fresa", precio: 25000, imagen: "https://via.placeholder.com/200?text=Pastel+Fresa" },
    { id: 2, nombre: "Cupcakes Vainilla", precio: 15000, imagen: "https://via.placeholder.com/200?text=Cupcakes+Vainilla" },
    { id: 3, nombre: "Brownies", precio: 12000, imagen: "https://via.placeholder.com/200?text=Brownies" },
    { id: 4, nombre: "Tarta de Chocolate", precio: 28000, imagen: "https://via.placeholder.com/200?text=Tarta+Chocolate" }
];

let carrito = [];

// Mostrar productos
const listaProductos = document.getElementById("lista-productos");
productos.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
        <img src="${prod.imagen}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>$${prod.precio}</p>
        <button onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
    `;
    listaProductos.appendChild(div);
});

// Agregar al carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    actualizarCarrito();
}

// Actualizar carrito
function actualizarCarrito() {
    document.getElementById("ver-carrito").textContent = `🛒 Carrito (${carrito.length})`;
}

// Mostrar modal carrito
const modal = document.getElementById("modal-carrito");
document.getElementById("ver-carrito").onclick = () => {
    mostrarCarrito();
    modal.style.display = "block";
};
document.getElementById("cerrar-carrito").onclick = () => modal.style.display = "none";

function mostrarCarrito() {
    const contenedor = document.getElementById("items-carrito");
    contenedor.innerHTML = "";
    let total = 0;
    carrito.forEach((item, index) => {
        total += item.precio;
        contenedor.innerHTML += `<p>${item.nombre} - $${item.precio} <button onclick="eliminarItem(${index})">❌</button></p>`;
    });
    document.getElementById("total").textContent = total;
}

function eliminarItem(index) {
    carrito.splice(index, 1);
    mostrarCarrito();
    actualizarCarrito();
}

// Finalizar compra
document.getElementById("finalizar-compra").onclick = () => {
    alert("Gracias por tu compra ❤️");
    carrito = [];
    actualizarCarrito();
    modal.style.display = "none";
};