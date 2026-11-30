// Número do WhatsApp com DDI e DDD, só números (ex.: "5511999999999"). Vazio = o WhatsApp abre
// pedindo para escolher o contato.
const WHATSAPP = "5527992490112";

// Tamanho do .zip do Windows, mostrado ao lado do botão (atualizado ao gerar o download).
const TAMANHO_WINDOWS = "16 MB";

const TUTORIAIS = [
  { grupo: "Primeiros passos", itens: [
    ["t01", "Criar o estacionamento", 26], ["t02", "Desenhar a planta", 51], ["t03", "Tabela de preços", 35],
  ] },
  { grupo: "Dia a dia", itens: [
    ["t04", "Registrar entrada", 43], ["t05", "Registrar saída e cobrar", 35], ["t06", "Achar um carro", 18],
    ["t07", "Histórico e correções", 28],
  ] },
  { grupo: "Equipe", itens: [
    ["t08", "Funcionários", 39], ["t09", "Turnos e caixa", 29], ["t10", "Contagem do pátio", 25],
  ] },
  { grupo: "Vários aparelhos", itens: [
    ["t19", "Equipe com o computador", 58], ["t20", "Equipe sem computador", 49],
    ["t13", "Computador da recepção", 31], ["t12", "Backup e outro aparelho", 29],
  ] },
  { grupo: "Premium", itens: [
    ["t14", "Mensalistas", 31], ["t15", "Reserva de vaga", 29], ["t16", "Relatórios", 25],
    ["t17", "Alertas e lembretes", 28], ["t18", "Auditoria e conflitos", 20],
  ] },
];

const tempo = (s) => (s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")} s`);

// ------------------------------------------------------------ WhatsApp e download
document.querySelectorAll("[data-whatsapp]").forEach((a) => {
  const texto = encodeURIComponent(a.dataset.whatsapp);
  a.href = WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${texto}` : `https://wa.me/?text=${texto}`;
  a.target = "_blank";
  a.rel = "noopener";
});
if (TAMANHO_WINDOWS) document.getElementById("windows-tamanho").textContent = `Arquivo .zip · ${TAMANHO_WINDOWS}`;

// ------------------------------------------------------------ topo
const topo = document.querySelector(".topo");
const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 8);
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

// ------------------------------------------------------------ videoteca
const lista = document.getElementById("videoteca-lista");
const tutorial = document.getElementById("video-tutorial");
const titulo = document.getElementById("tutorial-titulo");
const duracao = document.getElementById("tutorial-tempo");
const botoes = new Map();

for (const { grupo, itens } of TUTORIAIS) {
  const bloco = document.createElement("div");
  bloco.className = "videoteca-grupo";
  bloco.innerHTML = `<h3>${grupo}</h3>`;
  for (const [id, nome, segundos] of itens) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "videoteca-item";
    b.innerHTML = `<img src="videos/${id}.jpg" width="960" height="540" loading="lazy" alt=""><b>${nome}</b><span>${tempo(segundos)}</span>`;
    b.addEventListener("click", () => escolher(id, true));
    bloco.append(b);
    botoes.set(id, { b, nome, segundos });
  }
  lista.append(bloco);
}

function escolher(id, tocar) {
  const item = botoes.get(id);
  if (!item) return;
  botoes.forEach(({ b }) => b.removeAttribute("aria-current"));
  item.b.setAttribute("aria-current", "true");
  tutorial.poster = `videos/${id}.jpg`;
  tutorial.src = `videos/${id}.mp4`;
  tutorial.setAttribute("aria-label", `Tutorial: ${item.nome}`);
  titulo.textContent = item.nome;
  duracao.textContent = tempo(item.segundos);
  if (tocar) tutorial.play().catch(() => {});
}
escolher("t01", false);

document.querySelectorAll("[data-tocar]").forEach((a) => {
  a.addEventListener("click", () => {
    const id = a.dataset.tocar;
    if (id === "principal") {
      setTimeout(() => document.getElementById("video-principal").play().catch(() => {}), 450);
    } else {
      escolher(id, false);
      setTimeout(() => tutorial.play().catch(() => {}), 450);
    }
  });
});

// ------------------------------------------------------------ planta de demonstração
// Mesmo desenho da planta do app (livre tracejada, ocupada azul com o carro visto de cima, bloqueada
// laranja) e os mesmos carros dos vídeos. Preço de exemplo: 10 min grátis, R$ 10,00 por hora começada.
const vagas = document.getElementById("planta-vagas");
const aviso = document.getElementById("planta-aviso");
const BLOQUEADA = 11;
const ocupadas = new Map([
  [0, ["RIO2A18", 100, "#1D4ED8"]], [1, ["QWE9876", 45, "#C9A877"]], [4, ["ABC1D23", 70, "#C9A877"]],
  [6, ["SGC6D39", 20, "#F8FAFC"]], [9, ["PRK4Q21", 130, "#1F2937"]],
]);
const chegando = [["BRA2E19", "#B91C1C"], ["KLM3B45", "#64748B"], ["FTZ7H02", "#F8FAFC"], ["GOL4C88", "#1D4ED8"],
  ["MTR1A55", "#1F2937"], ["HJK2D90", "#15803D"], ["PAR8K31", "#C9A877"]];
const reais = (c) => `R$ ${(c / 100).toFixed(2).replace(".", ",")}`;
const permanencia = (m) => (m < 60 ? `${m}min` : `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}min`);
const valor = (m) => (m <= 10 ? 0 : Math.ceil(m / 60) * 1000);
const nomeVaga = (i) => `A${String(i + 1).padStart(2, "0")}`;

// Carro visto de cima (frente para cima), na cor do veículo.
const carro = (cor) => `<svg viewBox="0 0 40 80" aria-hidden="true">
  <rect x="3" y="12" width="5" height="12" rx="2" fill="#0F172A"/><rect x="32" y="12" width="5" height="12" rx="2" fill="#0F172A"/>
  <rect x="3" y="56" width="5" height="12" rx="2" fill="#0F172A"/><rect x="32" y="56" width="5" height="12" rx="2" fill="#0F172A"/>
  <rect x="6" y="3" width="28" height="74" rx="11" fill="${cor}" stroke="rgba(15,23,42,.35)" stroke-width="1.5"/>
  <path d="M10 26q10-7 20 0l-2 9q-8-3-16 0z" fill="#1E293B"/><path d="M12 60q8 3 16 0l1.5 7q-9.5 4-19 0z" fill="#1E293B"/>
  <rect x="11" y="37" width="18" height="20" rx="3" fill="rgba(255,255,255,.18)"/>
  <rect x="9" y="5" width="6" height="3" rx="1.5" fill="#FDE68A"/><rect x="25" y="5" width="6" height="3" rx="1.5" fill="#FDE68A"/>
  <rect x="9" y="72" width="6" height="3" rx="1.5" fill="#EF4444"/><rect x="25" y="72" width="6" height="3" rx="1.5" fill="#EF4444"/>
</svg>`;
const icone = `<svg class="vaga-icone" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.4A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.6L19 11v6h-2v2h-2v-2H9v2H7v-2H5zm2.2 0h9.6l-1.1-3.3a1 1 0 0 0-1-.7H9.3a1 1 0 0 0-1 .7zM7.5 15a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zm9 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z"/></svg>`;

function desenharVaga(i) {
  const v = vagas.children[i];
  if (i === BLOQUEADA) {
    v.className = "vaga bloqueada";
    v.setAttribute("aria-label", `Vaga ${nomeVaga(i)}, bloqueada.`);
    return;
  }
  const ocupada = ocupadas.get(i);
  v.className = `vaga ${ocupada ? "ocupada" : "livre"}`;
  v.setAttribute("aria-label", ocupada ? `Vaga ${nomeVaga(i)}, ocupada por ${ocupada[0]}. Dar saída.` : `Vaga ${nomeVaga(i)}, livre. Registrar entrada.`);
  if (ocupada) v.querySelector(".vaga-carro").innerHTML = carro(ocupada[2]);
}

function placar() {
  const n = ocupadas.size;
  const livres = 12 - n - 1;
  document.getElementById("placar").textContent = `${n} de 12 ocupadas · ${livres} ${livres === 1 ? "livre" : "livres"}`;
  document.getElementById("n-livre").textContent = livres;
  document.getElementById("n-ocupada").textContent = n;
}

for (let i = 0; i < 12; i++) {
  const v = document.createElement("button");
  v.type = "button";
  v.innerHTML = `<span class="vaga-nome">${nomeVaga(i)}</span>${icone}<span class="vaga-carro"></span>`;
  v.addEventListener("click", () => {
    if (i === BLOQUEADA) {
      aviso.innerHTML = `A <b>${nomeVaga(i)}</b> está bloqueada (manutenção). O dono desbloqueia na edição da planta.`;
      return;
    }
    const ocupada = ocupadas.get(i);
    if (ocupada) {
      const [placa, minutos, cor] = ocupada;
      ocupadas.delete(i);
      chegando.push([placa, cor]);
      aviso.innerHTML = `Saída de <span class="placa">${placa}</span> da ${nomeVaga(i)}: ficou ${permanencia(minutos)}, cobrar <b>${reais(valor(minutos))}</b>.`;
    } else {
      const [placa, cor] = chegando.shift();
      ocupadas.set(i, [placa, 1 + Math.floor(Math.random() * 15), cor]);
      aviso.innerHTML = `Entrada de <span class="placa">${placa}</span> registrada na ${nomeVaga(i)}.`;
    }
    desenharVaga(i);
    placar();
  });
  vagas.append(v);
  desenharVaga(i);
}
placar();

if (!WHATSAPP) console.warn("ParkAqui: defina WHATSAPP em app.js antes de publicar.");
