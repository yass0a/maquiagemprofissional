[09:16, 16/08/2025] >: :root{
  --lilas:#b57edc;
  --lilas-escuro:#8f5cc9;
  --rosa:#ff6eb5;
  --rosa-escuro:#f04f9a;
  --preto:#0f0f12;
  --cinza:#6b6b75;
  --branco:#ffffff;
  --bg:#fffefe;
  --radius:16px;
  --shadow:0 10px 30px rgba(0,0,0,.08);
}

*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{
  font-family:Poppins,system-ui,-apple-system,Segoe UI,Roboto,Arial,Helvetica,sans-serif;
  background:var(--bg);
  color:#1a1a1a;
  line-height:1.6;
}

/* Topbar */
.topbar{
  background:linear-gradient(90deg,var(--lilas),var(--rosa));
  color:var(--branco);
  font-size:.9rem;
  display:flex;align-items:center;justify-content:center;
  gap:1rem;padding:.5rem 1rem;
}
.topbar__cta{
  background:rgba(255,255,255,.2);
  color:var(--branco);
  padding:.35rem .7rem;border-radius…
[09:20, 16/08/2025] >: /* ========= Configurações ========= */
/* Substitua pelo seu número de WhatsApp no formato 55DDDNÚMERO */
const WHATSAPP_NUMBER = "33998228756";

/* ========= Utilidades ========= */
const money = (n) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);

const mkZapUrl = (texto) =>
  https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)};

const anoSpan = document.getElementById("ano");
if (anoSpan) anoSpan.textContent = new Date().getFullYear();

/* ========= Menu mobile ========= */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
if (navToggle) {
  navToggle.addEventListener("click", () => nav.classList.toggle("show"));
}
/* ========= Agendamentos rápidos (serviços e tabela de valores) ========= */
document.querySelectorAll(".js-whatsapp").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nome = btn.dataset.item || "Serviço";
    const preco = btn.dataset.preco ? Number(btn.dataset.preco) : null;
    const texto =
      Olá! Quero agendar: *${nome}* +
      (preco ? ` — Valor: ${money(preco)}` : "") +
      .%0A%0AQuando você tem horários disponíveis?;
    window.open(mkZapUrl(texto), "_blank");
  });
});

/* ========= Loja simples com carrinho ========= */
const cart = [];
const cartItemsSpan = document.getElementById("cartItems");
const updateCartUi = () => {
  cartItemsSpan.textContent =
    cart.length === 0
      ? "0 itens"
      : `${cart.length} item${cart.length > 1 ? "s" : ""} — ${money(
          cart.reduce((s, i) => s + i.preco, 0)
        )}`;
};

document.querySelectorAll(".js-buy").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.dataset.item;
    const preco = Number(btn.dataset.preco || 0);
    cart.push({ item, preco });
    updateCartUi();
    btn.textContent = "Adicionado ✓";
    setTimeout(() => (btn.textContent = "Comprar"), 1000);
  });
});

document.getElementById("btnCheckout")?.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }
  const linhas = cart
    .map((i, idx) => ${idx + 1}. ${i.item} — ${money(i.preco)})
    .join("%0A");
  const total = money(cart.reduce((s, i) => s + i.preco, 0));
  const texto = Olá! Quero finalizar minha compra:%0A%0A${linhas}%0A%0ATotal: *${total}*;
  window.open(mkZapUrl(texto), "_blank");
});

/* ========= Contato (form abre WhatsApp com mensagem) ========= */
document.getElementById("formContato")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const nome = data.get("nome");
  const telefone = data.get("telefone");
  const mensagem = (data.get("mensagem") || "").toString().trim();
  const texto =
    Olá! Meu nome é ${nome} (${telefone}). +
    (mensagem ? %0A${mensagem} : "") +
    %0A%0APodemos falar sobre disponibilidade e valores?;
  window.open(mkZapUrl(texto), "_blank");
});

/* ========= WhatsApp rápido (botão flutuante e CTA) ========= */
const abrirZapDireto = () => window.open(mkZapUrl("Olá! Quero um orçamento :)"), "_blank");
document.getElementById("fabZap")?.addEventListener("click", abrirZapDireto);
document.getElementById("btnZapDireto")?.addEventListener("click", (e) => {
  e.preventDefault(); abrirZapDireto();
});

