let compras = JSON.parse(localStorage.getItem("minhasCompras")) || [];
const lista = document.getElementById("adminLista");

function renderAdmin() {
  lista.innerHTML = "";

  compras.forEach((p, i) => {
    lista.innerHTML += `
      <li>
        <strong>${p.nome}</strong> - ${p.status}
        <button onclick="avancar(${i})">Avançar status</button>
      </li>
    `;
  });
}

function avancar(i) {
  compras[i].status =
    compras[i].status === "Pago"
      ? "Enviado"
      : "Entregue";

  localStorage.setItem("minhasCompras", JSON.stringify(compras));
  renderAdmin();
}

renderAdmin();
