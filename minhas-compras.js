const lista = document.getElementById("lista");
const compras =
  JSON.parse(localStorage.getItem("minhasCompras")) || [];

if (compras.length === 0) {
  lista.innerHTML = `
    <p style="opacity:.7;text-align:center;">
      Nenhuma compra realizada ainda.
    </p>
  `;
}

compras.forEach(p => {
  lista.innerHTML += `
    <li class="item-carrinho">
      <img src="${p.imagem}">
      <div class="info">
        <strong>${p.nome}</strong>
        <span>Tamanho: ${p.tamanho}</span>
        <span>Status: ${p.status}</span>
        <small>${p.data}</small>
      </div>
    </li>
  `;
});
function proximoStatus(status) {
  if (status === "Pago") return "Enviado";
  if (status === "Enviado") return "Entregue";
  return "Entregue";
}
