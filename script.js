const PIX_CONFIG = {
  chave: "11939449778"
};

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
let produtoAtual = null;

const modal = document.getElementById("modalProduto");
const nomeEl = document.getElementById("modalNomeProduto");
const precoEl = document.getElementById("modalPrecoProduto");
const cartCount = document.getElementById("cartCount");

/* ABRIR MODAL */
function abrirModalProduto(nome, preco, imagem) {
  produtoAtual = { nome, preco, imagem };
  nomeEl.innerText = nome;
  precoEl.innerText = `R$ ${preco.toFixed(2)}`;
  modal.style.display = "flex";
}

/* FECHAR MODAL */
function fecharModalProduto() {
  modal.style.display = "none";
}

/* ADICIONAR AO CARRINHO */
function addCarrinho(tamanho) {
  carrinho.push({ ...produtoAtual, tamanho });
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  animarProduto();
  fecharModalProduto();
  atualizarBadge();
}

/* BADGE */
function atualizarBadge() {
  cartCount.innerText = carrinho.length;
}

/* ANIMAÇÃO VOANDO */
function animarProduto() {
  const img = document.createElement("img");
  img.src = produtoAtual.imagem;
  img.style.position = "fixed";
  img.style.width = "60px";
  img.style.top = "50%";
  img.style.left = "50%";
  img.style.transition = "all .8s ease";
  img.style.zIndex = "999";

  document.body.appendChild(img);

  setTimeout(() => {
    img.style.top = "20px";
    img.style.left = "90%";
    img.style.opacity = "0";
    img.style.transform = "scale(0.2)";
  }, 50);

  setTimeout(() => img.remove(), 900);
}

atualizarBadge();
