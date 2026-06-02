const { jsPDF } = window.jspdf;

const btnReiniciar = document.getElementById("btn_reiniciar");
const btnImprimirPdf = document.getElementById("btn_pdf");
const divTicket = document.getElementById("ticket-visual");


btnReiniciar.addEventListener("click", () => {

    const nombreUsuario = localStorage.removeItem("usuario");
    const totalCompra = localStorage.removeItem("totalCompra");
    const carrito = localStorage.removeItem("arrayCarrito");
    window.location.replace("../bienvenida/index.html");
});

window.addEventListener("DOMContentLoaded", () => {
    const nombreUsuario = localStorage.getItem("usuario");
    const totalCompra = localStorage.getItem("totalCompra");
    const carrito = JSON.parse(localStorage.getItem("arrayCarrito")) || [];
    const fecha = new Date();

    divTicket.innerHTML = `
        <h2>FACTURA B</h2>
        <hr>
        <p>Cliente: ${nombreUsuario}</p>
        <p>Fecha: ${fecha.toLocaleString()}</p>
        ${carrito.map(p => `<p>${p.nombre} x${p.cantidad} - $${p.precio * p.cantidad}</p>`).join("")}
        <hr>
        <h3>TOTAL: $${totalCompra}.00</h3>
    `;
});


btnImprimirPdf.addEventListener("click", () => {

    const nombreUsuario = localStorage.getItem("usuario");
    const totalCompra = localStorage.getItem("totalCompra");
    const carrito = JSON.parse(localStorage.getItem("arrayCarrito")) || [];
    const fechaActual = new Date().toLocaleString('es-AR');
    const pdfCompra = new jsPDF({
        
    });

    pdfCompra.setFont("courier", "bold"); 
    pdfCompra.setDrawColor(0, 0, 0);
    pdfCompra.setLineWidth(0.3);

    let y = 40;

    pdfCompra.addImage("../images/logo.png", "PNG", 25, 0, 150, 30)

    y += 10;

    pdfCompra.setFontSize(18);
    pdfCompra.text("FACTURA B", 90, y);
    y += 15;

    pdfCompra.setFontSize(14);
    pdfCompra.text(`Cliente: ${nombreUsuario}`, 10, y);
    pdfCompra.text(`Fecha: ${fechaActual}`, 120, y);
    y += 6;

    pdfCompra.line(10, y, 200, y);
    y += 8;

    pdfCompra.setFontSize(18);
    pdfCompra.text("Resumen de Compra", 10, y);
    y += 8;

    pdfCompra.setFontSize(14);
    carrito.forEach(producto => {
        pdfCompra.text(`- ${producto.nombre}`, 10, y);
        pdfCompra.text(`x${producto.cantidad}`, 115, y);
        pdfCompra.text(`$${producto.precio * producto.cantidad}`, 160, y);
        y += 7;
    });

    y += 3;
    pdfCompra.line(10, y, 200, y);
    y += 8;

    pdfCompra.setFontSize(18);
    pdfCompra.text(`TOTAL:`, 10, y);
    pdfCompra.text(`$${totalCompra}.00`, 160, y);

    pdfCompra.save(`Ticket-${nombreUsuario}.pdf`);
});

