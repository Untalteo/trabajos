
const anioActual = document.getElementById("anioActual");

anioActual.textContent = new Date().getFullYear();



const mensajeBienvenida = document.getElementById("mensajeBienvenida");


setTimeout(() => {
    mensajeBienvenida.style.display = "none";
}, 5000);



const botonMenu = document.querySelector(".menu-toggle");

const menu = document.querySelector(".menu");


botonMenu.addEventListener("click", () => {

    menu.classList.toggle("activo");

});



const formulario = document.getElementById("formularioCotizador");

const resultado = document.getElementById("resultado");

const mensajeError = document.getElementById("mensajeError");



formulario.addEventListener("submit", function (event) {

    
    event.preventDefault();

   
    const nombre = document.getElementById("nombre").value.trim();

    const productoSelect = document.getElementById("producto");

    const productoTexto =
        productoSelect.options[productoSelect.selectedIndex].text;

    const precio = Number(productoSelect.value);

    const cantidad = Number(document.getElementById("cantidad").value);

    
    if (nombre === "") {

        mensajeError.textContent =
            "El nombre es obligatorio.";

        resultado.innerHTML = "";

        return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {

        mensajeError.textContent =
            "La cantidad debe ser un número mayor a cero.";

        resultado.innerHTML = "";

        return;
    }

    
    mensajeError.textContent = "";

    const subtotal = precio * cantidad;

    const iva = subtotal * 0.19;

    const total = subtotal + iva;

   
    const totalFormateado =
        total.toLocaleString("es-CO", {
            style: "currency",
            currency: "COP"
        });

   
    resultado.innerHTML = `
        <h3>Resumen del Pedido</h3>

        <p><strong>Cliente:</strong> ${nombre}</p>

        <p><strong>Producto:</strong> ${productoTexto}</p>

        <p><strong>Cantidad:</strong> ${cantidad}</p>

        <p><strong>Total con IVA:</strong> ${totalFormateado}</p>
    `;

});