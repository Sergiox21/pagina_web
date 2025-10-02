let pedido = {
  menu: "",
  acompanamientos: [],
  pago: "",
};

function seleccionarMenu(menu) {
  pedido.menu = menu;
  mostrarAcompanamientos(menu);
}

function mostrarAcompanamientos(menu) {
  let div = document.getElementById("acompanamientos");
  div.innerHTML = "";

  let opciones = [];

  if (menu === "Caldo de Gallina") {
    opciones = ["Huevo", "Papa", "Fideos"];
  } else if (menu === "Lomo Saltado") {
    opciones = ["Arroz", "Papa frita"];
  } else if (menu === "Pollo a la Brasa") {
    opciones = ["Ensalada", "Papa frita", "Arroz chaufa"];
  }

  opciones.forEach(op => {
    let label = document.createElement("label");
    label.innerHTML = `<input type="checkbox" value="${op}"> ${op}`;
    div.appendChild(label);
    div.appendChild(document.createElement("br"));
  });
}

function siguientePaso(num) {
  document.querySelectorAll(".paso").forEach(p => p.classList.remove("activo"));
  document.getElementById("paso" + num).classList.add("activo");
}

function anteriorPaso(num) {
  document.querySelectorAll(".paso").forEach(p => p.classList.remove("activo"));
  document.getElementById("paso" + num).classList.add("activo");
}

function enviarPedido() {
  let acomp = [];
  document.querySelectorAll("#acompanamientos input:checked").forEach(el => acomp.push(el.value));
  pedido.acompanamientos = acomp;

  let metodoPago = document.querySelector("input[name='pago']:checked");
  if (metodoPago) {
    pedido.pago = metodoPago.value;
  }

  let mensaje = `*Pedido desde LA ESQUINA DEL SABOR*%0A
  Menú: ${pedido.menu}%0A
  Acompañamientos: ${pedido.acompanamientos.join(", ")}%0A
  Método de pago: ${pedido.pago}%0A
  (Adjuntar captura de pago si es Yape)`;

  let url = `https://wa.me/51933642183?text=${mensaje}`;
  window.open(url, "_blank");
}
