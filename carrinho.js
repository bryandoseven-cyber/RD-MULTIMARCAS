let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const lista = document.getElementById("listaCarrinho");
const totalEl = document.getElementById("total");
const modalPix = document.getElementById("modalPix");

function renderCarrinho() {
  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(p => {
    total += p.preco;
    lista.innerHTML += `
      <li class="item-carrinho">
        <img src="${p.imagem}">
        <div class="info">
          <strong>${p.nome}</strong>
          <span>Tamanho: ${p.tamanho}</span>
          <span>R$ ${p.preco.toFixed(2)}</span>
        </div>
      </li>
    `;
  });

  totalEl.innerText = `Total: R$ ${total.toFixed(2)}`;
}

renderCarrinho();

/* 1️⃣ ENVIO WHATSAPP */
function enviarPedidoWhats() {
  const nome = document.getElementById("nome");
  const endereco = document.getElementById("endereco");

  if (!nome || !endereco || !nome.value || !endereco.value) {
    alert("Preencha nome e endereço");
    return;
  }

  let msg = `🛍️ *Novo Pedido - RD Multimarcas*\n\n`;
  msg += `👤 Nome: ${nome.value}\n`;
  msg += `📍 Endereço: ${endereco.value}\n\n`;

  carrinho.forEach(p => {
    msg += `• ${p.nome} (${p.tamanho}) - R$ ${p.preco.toFixed(2)}\n`;
  });

  window.open(
    `https://wa.me/5511939449778?text=${encodeURIComponent(msg)}`,
    "_blank"
  );

  abrirPix();
}

/* 2️⃣ PIX */
function abrirPix() {
  modalPix.innerHTML = `
    <div class="modal-content">
      <h3>Pagamento via Pix</h3>

      <img src="image/qr.jpeg"



      <p><strong>Chave Pix:</strong></p>
      <p class="pix-chave">55517365809

      <button onclick="confirmarPagamento()">Já paguei</button>
    </div>
  `;
  modalPix.style.display = "flex";
}

/* 3️⃣ CONFIRMAÇÃO + STATUS */
function confirmarPagamento() {
  let compras =
    JSON.parse(localStorage.getItem("minhasCompras")) || [];

  carrinho.forEach(p => {
    compras.push({
      ...p,
      status: "Pago",
      data: new Date().toLocaleString()
    });
  });

  localStorage.setItem("minhasCompras", JSON.stringify(compras));
  localStorage.removeItem("carrinho");

  modalPix.innerHTML = `
    <div class="modal-content">
      <div style="font-size:60px;color:#22c55e">✔</div>
      <p>Pagamento confirmado</p>
    </div>
  `;

  setTimeout(() => {
    location.href = "minhas-compras.html";
  }, 1500);
}
