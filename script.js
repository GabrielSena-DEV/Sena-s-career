/* ==========================================================
   CONFIGURAÇÃO — edite aqui sem mexer no resto do código
   ========================================================== */

// Níveis de 0 a 100 (ajuste para refletir a sua realidade)
const SKILLS = [
  { nome: "HTML",       nivel: 90, desc: "Estrutura semântica e acessível.",
    icone: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4"/>' },
  { nome: "CSS",        nivel: 85, desc: "Layouts responsivos, animações e design de interface.",
    icone: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>' },
  { nome: "JavaScript", nivel: 80, desc: "Interatividade, lógica de front-end e consumo de dados.",
    icone: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>' },
  { nome: "Python",     nivel: 88, desc: "Automação, processamento de dados, sistemas e jogos com Pygame.",
    icone: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>' },
  { nome: "Power BI",   nivel: 75, desc: "Dashboards, medidas e indicadores para apoiar decisões.",
    icone: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>' },
  { nome: "SQL / MySQL", nivel: 70, desc: "Modelagem de tabelas e consultas (ex.: banco do Nexus HUB).",
    icone: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>' },
];

// Projetos exibidos na seção "Partidas jogadas".
// Para adicionar o link do código, inclua { rotulo: "Código", url: "https://github.com/..." } em links.
const PROJETOS = [
  { destaque: true, tag: "Sistema / ERP Web", img: "assets/img/proj-nexus.jpg",
    titulo: "Nexus HUB",
    desc: "ERP web para uma microempresa real de reparos elétricos em caminhões e vans. Cadastro de clientes, veículos, peças e serviços, ordens de serviço com painel de revisão e exportação em PDF. Banco MySQL com 9 tabelas. Apresentado no XIX Workshop da FATEC Campinas.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    links: [
      { rotulo: "Ver demo", url: "https://nexus-sistem-hub.vercel.app/" },
      { rotulo: "Site Tool & Tech", url: "https://tool-tech-51.vercel.app/" },
    ] },
  { tag: "Front-End / E-commerce", img: "assets/img/proj-kart.jpg",
    titulo: "Kart to Top",
    desc: "Loja virtual de automobilismo e kartismo em HTML, CSS e JavaScript puros. Catálogo gerado dinamicamente, filtros por categoria, busca, ofertas relâmpago com timer, favoritos e carrinho em tempo real. Layout responsivo.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ rotulo: "Ver online", url: "https://kart-to-top-e-commerce.vercel.app/" }] },
  { tag: "Jogo / Python", img: "assets/img/proj-harvest.jpg",
    titulo: "Harvest Defense",
    desc: "Tower defense de fazenda em Pygame: ondas de monstros, seis heróis com poderes, árvore de habilidades, ranking, perfis locais e três níveis de dificuldade. Mais de 3,6 mil linhas de Python.",
    stack: ["Python", "Pygame"],
    links: [] },
  { tag: "Game Jam / Python", img: "assets/img/proj-guarabyte.jpg",
    titulo: "GuaráByte: Protocolo ODS",
    desc: "Jogo de digitação criado em equipe de quatro na Game Jam FATEC Campinas 2025. Um lobo-guará digital depura vírus em quatro fases, cada uma ligada a um ODS (4, 9, 10 e 11), com cutscenes e chefão.",
    stack: ["Python", "Pygame"],
    links: [] },
];

// Power BI / Dados: adicione seus relatórios aqui. Enquanto estiver vazio, aparece "Em obras...".
// { tag: "Power BI", titulo: "Painel de ...", desc: "O que mostra e que decisão apoiou.",
//   img: "assets/img/dashboard.jpg", stack: ["Power BI", "DAX", "SQL"],
//   links: [{ rotulo: "Ver relatório", url: "https://..." }] }
const DADOS = [];
const DADOS_EM_OBRAS = [
  { tag: "Power BI / Dashboard" },
  { tag: "Python / Tratamento de dados" },
];

// Galeria "Dentro e fora da tela". cat: tech | esporte | palco
const GALERIA = [
  { src: "assets/img/agis-hpe-2.jpg", cat: "tech",    alt: "Gabriel no workshop Modernização da Virtualização, Agis e HPE", leg: "Workshop Agis × HPE" },
  { src: "assets/img/workshop-equipe.jpg", cat: "tech", alt: "Equipe no palco do XIX Workshop da FATEC Campinas", leg: "XIX Workshop · FATEC" },
  { src: "assets/img/corrida.jpg", cat: "esporte",  alt: "Treino de corrida em grupo", leg: "Treino de corrida" },
  { src: "assets/img/hpe-neon.jpg", cat: "tech",    alt: "Letreiro neon da HPE", leg: "HPE" },
  { src: "assets/img/quadra-02.jpg", cat: "esporte", alt: "Gabriel em posição de recepção na quadra", leg: "Pronto para o saque" },
  { src: "assets/img/agis-hpe-1.jpg", cat: "tech",  alt: "Gabriel assistindo à palestra do workshop Agis e HPE", leg: "Modernização da Virtualização" },
  { src: "assets/img/parque.jpg", cat: "palco",     alt: "Salto e chute alto em um parque", leg: "Movimento" },
  { src: "assets/img/equipe-fatec.jpg", cat: "tech", alt: "Equipe de amigos na FATEC Campinas", leg: "Equipe · FATEC" },
  { src: "assets/img/quadra-03.jpg", cat: "esporte", alt: "Gabriel em quadra com a bola", leg: "Em quadra" },
  { src: "assets/img/quadra-01.jpg", cat: "esporte", alt: "Gabriel em quadra, camisa 9", leg: "Camisa 9" },
  { src: "assets/img/palco.jpg", cat: "palco",      alt: "Apresentação no palco", leg: "Palco" },
];

// Cards "Em obras..." exibidos enquanto PROJETOS estiver vazio
const EM_OBRAS = [
  { tag: "Automação / Python" },
  { tag: "Front-End / Web" },
  { tag: "Dados & Sistemas" },
];

const FRASES = ["Tech Enthusiast", "Automation Builder", "Data Thinker", "Problem Solver"];

/* ========================================================== */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduzMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Skills (medidor em segmentos) ---- */
function renderSkills() {
  $("#stats").innerHTML = SKILLS.map(s => `
    <article class="stat">
      <div class="stat-top">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true">${s.icone}</svg>${s.nome}</h3>
        <span class="pct" data-alvo="${s.nivel}">0%</span>
      </div>
      <p>${s.desc}</p>
      <div class="meter" data-nivel="${s.nivel}" role="img" aria-label="${s.nome}: ${s.nivel}%">
        ${'<i></i>'.repeat(20)}
      </div>
    </article>`).join("");
}

/* ---- Projetos e Dados (cards) ---- */
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function cardHTML(p) {
  const chips = (p.stack || []).map(t => `<li>${esc(t)}</li>`).join("");
  const links = (p.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)} ↗</a>`).join("");
  return `
    <article class="card ${p.destaque ? "featured" : ""} reveal">
      ${p.img ? `<div class="card-img"><img src="${esc(p.img)}" alt="Captura de tela do projeto ${esc(p.titulo)}" loading="lazy"></div>` : ""}
      <div class="card-body">
        <span class="chip">${esc(p.tag)}</span>
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.desc)}</p>
        ${chips ? `<ul class="stack">${chips}</ul>` : ""}
        ${links ? `<div class="links">${links}</div>` : ""}
      </div>
    </article>`;
}

function emObrasHTML(p, texto) {
  return `
    <article class="card soon reveal">
      <div class="card-body">
        <span class="chip">${esc(p.tag)}</span>
        <h3>Em obras...</h3>
        <p>${texto}</p>
        <div class="build"><small><span>Carregando</span><span>em breve</span></small>
          <div class="bar"><i></i></div></div>
      </div>
    </article>`;
}

function renderProjetos() {
  $("#cards").innerHTML = PROJETOS.length
    ? PROJETOS.map(cardHTML).join("")
    : EM_OBRAS.map(p => emObrasHTML(p, "Novo projeto sendo preparado no vestiário.")).join("");

  $("#bi").innerHTML = DADOS.length
    ? DADOS.map(cardHTML).join("")
    : DADOS_EM_OBRAS.map(p => emObrasHTML(p, "Relatório sendo montado. Em breve, o painel completo.")).join("");
}

/* ---- Galeria com filtro ---- */
function renderGaleria() {
  $("#masonry").innerHTML = GALERIA.map(g => `
    <button class="m-item" data-cat="${g.cat}" data-src="${g.src}">
      <img src="${g.src}" alt="${esc(g.alt)}" loading="lazy">
      <span>${esc(g.leg)}</span>
    </button>`).join("");

  $$(".filters button").forEach(b => b.addEventListener("click", () => {
    $$(".filters button").forEach(x => x.classList.toggle("on", x === b));
    $$(".m-item").forEach(it => it.classList.toggle("hide", b.dataset.f !== "all" && it.dataset.cat !== b.dataset.f));
  }));
}

/* ---- Contador animado ---- */
function contar(el, alvo, sufixo = "") {
  if (reduzMovimento) { el.textContent = alvo + sufixo; return; }
  const dur = 1400, ini = performance.now();
  const passo = t => {
    const p = Math.min((t - ini) / dur, 1);
    el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))) + sufixo;
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

/* ---- Animações ao entrar na tela ---- */
function iniciarObservers() {
  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in");

      $$("[data-fill]", el).forEach(b => b.style.width = b.dataset.fill + "%");
      $$("[data-count]", el).forEach(c => contar(c, +c.dataset.count));
      $$(".meter", el).forEach((m, i) => {
        const ligar = Math.round(m.dataset.nivel / 5);
        $$("i", m).forEach((seg, n) => setTimeout(() => seg.classList.toggle("on", n < ligar), n * 45 + i * 120));
        contar(m.closest(".stat").querySelector(".pct"), +m.dataset.nivel, "%");
      });
      io.unobserve(el);
    });
  }, { threshold: 0.18 });

  $$(".reveal").forEach(el => io.observe(el));
}

/* ---- Nav: fundo, barra de progresso e seção ativa ---- */
function iniciarNav() {
  const nav = $("#nav"), barra = $("#progress");
  const links = $$(".menu a:not(.cta)");
  const secoes = links.map(a => $(a.getAttribute("href"))).filter(Boolean);

  const aoRolar = () => {
    const topo = scrollY, total = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (topo / total * 100) + "%";
    nav.classList.toggle("scrolled", topo > 30);
    const atual = secoes.findLast?.(s => s.offsetTop - 140 <= topo) ?? secoes[0];
    links.forEach(a => a.classList.toggle("active", atual && a.getAttribute("href") === "#" + atual.id));
  };
  addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  const burger = $("#burger"), menu = $("#menu");
  const alternar = abrir => {
    menu.classList.toggle("open", abrir);
    burger.setAttribute("aria-expanded", abrir);
  };
  burger.addEventListener("click", () => alternar(!menu.classList.contains("open")));
  $$("a", menu).forEach(a => a.addEventListener("click", () => alternar(false)));
}

/* ---- Texto digitado no hero ---- */
function digitar() {
  const alvo = $("#typed");
  if (reduzMovimento) return;
  let f = 0, c = FRASES[0].length, apagando = true;
  const ciclo = () => {
    const frase = FRASES[f];
    alvo.textContent = frase.slice(0, c);
    if (apagando) {
      if (--c < 0) { apagando = false; f = (f + 1) % FRASES.length; c = 0; }
      return setTimeout(ciclo, 45);
    }
    if (++c > FRASES[f].length) { apagando = true; c = FRASES[f].length; return setTimeout(ciclo, 2200); }
    setTimeout(ciclo, 85);
  };
  setTimeout(ciclo, 2200);
}

/* ---- Luz que segue o cursor ---- */
function iniciarGlow() {
  const glow = $("#glow");
  if (matchMedia("(pointer: coarse)").matches) { glow.remove(); return; }
  addEventListener("pointermove", e => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  }, { passive: true });
}

/* ---- Lightbox (qualquer elemento com data-src) ---- */
function iniciarLightbox() {
  const box = $("#lightbox"), img = $("img", box);
  document.addEventListener("click", e => {
    const alvo = e.target.closest("[data-src]");
    if (!alvo) return;
    img.src = alvo.dataset.src;
    img.alt = $("img", alvo)?.alt || "";
    box.hidden = false;
  });
  box.addEventListener("click", () => box.hidden = true);
  addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });
}

/* ---- Iniciar ---- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  renderSkills();
  renderProjetos();
  renderGaleria();
  iniciarNav();
  iniciarGlow();
  iniciarLightbox();
  digitar();
  iniciarObservers();
});
