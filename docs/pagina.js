"use strict";
const $ = (s) => document.querySelector(s);
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };

/* ---- os chefes ---- */
const CHEFES = [
  ["lobisomem", "Lobisomem da Lua Rubra", "O Uivo que Esvaziou as Ruas", "Cemitério Antigo", "#b99aff", "Uma fera que tomou o cemitério e não se afasta das covas. Rápido e agressivo, atravessa seus golpes como sombra, salta de longe e emenda uma garra na outra.", "Esquiva Sombria", "Esquiva rápida que atravessa golpes, no chão e no ar. Ataque logo depois dela para causar mais dano."],
  ["bertrand", "Bertrand", "O Faroleiro que Ficou", "Ponte da Torre-Farol", "#ffc26b", "O faroleiro da cidade morreu na ponte com a chave da torre no cinto e continua de vigia, possuído por um rei morto. Ataca com a vara de gancho, óleo em chamas e a luz do farol.", "A chave da torre", "Abre a Torre-Farol, de onde se desce para Sancta Velária."],
  ["malvoris", "Rei Malvóris", "O Rei que não Aceitou a Morte", "Basílica do Coração Velado", "#ff9a58", "Morreu na sela defendendo Vera Cruz, há trezentos anos, e a Lua Rubra fundiu o rei ao cavalo. Alterna espada, escudo e investidas, e chega a arrancar as próprias costelas para arremessar.", "Pulo Duplo", "Um segundo salto no ar para alcançar passagens altas."],
  ["guardiao", "Guardião de Brenhal", "O Portão que Respira", "Portões de Brenhal", "#7bf0ae", "O porteiro do rei cumpre há trezentos anos a ordem de manter o portão fechado. Anda devagar e bate pesado: racha o chão, invoca mortos e faz chover almas sobre a arena.", "Queda do Guardião", "Um golpe em queda que quebra pisos rachados e atinge todos os inimigos em volta."],
  ["estrige", "A Estrige", "A Viúva das Brasas", "Copa da Floresta da Cinza", "#ffcf8f", "Coruja gigante que aprendeu a beber sangue quando a caça sumiu da floresta. No meio da luta ela apaga a lua, e você precisa achar os olhos verdadeiros no escuro para saber de onde vem o ataque.", "Asas de Pano", "Plane por longas distâncias e suba nas correntes de ar quente."],
  ["mae_do_poco", "A Mãe do Poço", "A Primeira que Chorou", "Vila de Cinzalta", "#a5d3ff", "O espírito de uma mulher que morreu no poço da vila, muitos invernos atrás. O grito dela apaga as velas da sala: reacenda todas com a espada para deixá-la vulnerável.", "Fôlego dos Afogados", "Permite andar, lutar e explorar debaixo d'água."],
  ["gaioleiro", "O Gaioleiro", "O que Nunca Pergunta o Nome", "Viaduto das Gaiolas", "#ffc784", "O carcereiro de Morvath usa uma gaiola de espinhos como arma e leva outra, cheia de presos, nas costas. Passe para trás dele e quebre a tranca: os presos seguram a corrente e ele fica parado.", "A Corrente", "Balance em argolas, vigas e ganchos e puxe alavancas a distância."],
  ["capitao", "Capitão da Vigília", "O que Ficou de Guarda", "Ossuário da Vigília", "#c9dcff", "Morreu no posto há dez invernos e ainda guarda o ossuário. O escudo dele segura quase todo golpe de frente: quebre a guarda com um ataque carregado ou acerte pelas costas.", "Investida do Vigia", "Avance de escudo erguido, quebre a guarda dos inimigos e derrube paredes ocas."],
  ["balseiro", "O Balseiro", "O que Ninguém Veio Buscar", "Rio de Brasas", "#8ceed8", "O barqueiro que levava os mortos pelo rio virou um colosso de pedra e brasa. Suba pelo remo dele para acertar o rosto e cuidado com a barca, que atravessa a arena de uma margem à outra.", "Passo do Balseiro", "Corra sobre a brasa por alguns instantes antes de afundar."],
  ["fundidor", "O Fundidor", "O que Perdeu o Rosto", "Rio de Brasas", "#ffb35c", "Fundia os sinos da região até ser obrigado a derreter os elmos dos soldados mortos. Hoje veste o rosto deles e transforma os próprios braços em lâminas de lava.", "Lâmina de Brasa", "O golpe carregado incendeia a espada, que passa a queimar raízes, teias e espinhos."],
  ["vaelkhor", "Vaelkhor", "O Wendigo da Pira", "Clareira da Pira Negra", "#a9e58a", "O espírito que protegia a floresta enlouqueceu de dor com um machado cravado nas costas. Começa a luta com garras e investidas, depois faz chover galhos em chamas e rasga o chão com raízes.", "A Seiva", "Recupera vida fora de combate e faz raízes mortas crescerem para abrir passagem."],
  ["carrasco", "O Carrasco", "O que Cumpriu Todas", "Subida à Capela", "#d3bcff", "Cravou o machado no espírito da floresta por ordem de Morvath e nunca mais teve paz. Luta com gancho e corda, sobe até o alto do pátio e desaba em cima de você.", "Misericórdia", "Inimigos quase mortos se rendem. Finalize-os com um golpe para recuperar vida."],
  ["morvath", "Morvath", "O Prelado das Cinzas", "Capela de Santa Cinza", "#ffdf9e", "O prelado que traiu a própria ordem e mandou queimar a floresta. Ataca com um turíbulo preso à corrente e, depois de beber do cálice, ganha asas de cinza e passa a lutar do alto.", "Corpo de Cinza", "Vire cinza por um instante para atravessar grades."],
];
const trilho = $("#trilho"), palco = $("#palco"), retrato = $("#retrato");
let vez = 0;
function mostra(i, foca) {
  const [id, nome, titulo, onde, cor, conto, dom, faz] = CHEFES[i];
  const n = ++vez, novo = new Image();
  [...trilho.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  novo.onload = () => {      // a figura antiga só sai quando a nova já chegou
    if (n !== vez) return;
    retrato.classList.add("troca");
    setTimeout(() => { if (n !== vez) return; retrato.src = novo.src; retrato.alt = nome; retrato.classList.remove("troca"); }, 180);
  };
  novo.src = `img/chefe-${id}.webp`;
  palco.style.setProperty("--cor", cor);
  $("#c-nome").textContent = nome; $("#c-titulo").textContent = titulo; $("#c-onde").textContent = onde; $("#c-conto").textContent = conto;
  $("#c-dom").replaceChildren(el("b", { textContent: dom }), faz);
  if (foca) trilho.children[i].scrollIntoView({ block: "nearest", inline: "center" });
}
CHEFES.forEach(([id, nome, , , cor], i) => {
  const b = el("button", { type: "button", title: nome, onclick: () => mostra(i, true) }, el("img", { src: `img/mini-${id}.webp`, alt: nome, loading: "lazy", width: 200, height: 200 }));
  b.style.setProperty("--cor", cor);
  b.setAttribute("aria-pressed", id === "vaelkhor");
  trilho.append(b);
});
palco.style.setProperty("--cor", "#a9e58a");
trilho.addEventListener("keydown", (e) => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], i = [...trilho.children].indexOf(document.activeElement);
  if (d && i >= 0) { e.preventDefault(); const k = (i + d + CHEFES.length) % CHEFES.length; trilho.children[k].focus(); mostra(k, true); }
});

/* ---- as almas na luta ---- */
[
  ["mae_do_poco", "Grito do Poço", "A Mãe do Poço", "Uma onda arrasta os inimigos e apaga o fogo no caminho.", "#a5d3ff"],
  ["carrasco", "Corda do Carrasco", "O Carrasco", "Cordas puxam os inimigos para o alto e os deixam expostos aos seus golpes.", "#ff6d72"],
  ["estrige", "Penas em Brasa", "A Estrige", "Antonius abre as asas no ar e dispara uma chuva de penas em chamas.", "#dc9cff"],
  ["fundidor", "Bronze Derretido", "O Fundidor", "Cobre a espada de metal derretido. Os inimigos mortos por ela viram estátuas de bronze.", "#ffa04a"],
  ["balseiro", "Última Travessia", "O Balseiro", "Antonius sobe na barca dos mortos e atropela quem estiver na frente.", "#5cf0cf"],
  ["capitao", "Carga da Vigília", "O Capitão", "Cinco soldados espectrais avançam ao seu lado e derrubam a linha inimiga.", "#ffeab4"],
  ["vaelkhor", "Galhada da Mata", "Vaelkhor", "Galhos prendem os inimigos no ar e passam a vida deles para você.", "#a4f57d"],
  ["morvath", "Passo de Cinza", "Morvath", "Antonius vira cinza e atravessa os inimigos, que explodem logo depois.", "#ffb877"],
  ["gaioleiro", "Gancho do Carcereiro", "O Gaioleiro", "Puxa inimigos leves até você e leva você até os mais pesados.", "#ffb14f"],
].forEach(([id, golpe, de, faz, cor]) => {
  const f = el("figure", {}, el("img", { src: `img/poder-${id}.webp`, alt: `${golpe}, o golpe da alma de ${de}`, loading: "lazy", width: 1280, height: 520 }),
    el("figcaption", {}, el("b", { textContent: golpe }), faz + " ", el("small", { textContent: `Alma: ${de}.` })));
  f.style.setProperty("--cor", cor);
  $("#fita").append(f);
});

/* ---- as lutas ---- */
[["vaelkhor", "Vaelkhor", "O Wendigo da Pira"], ["balseiro", "O Balseiro", "O que Ninguém Veio Buscar"], ["fundidor", "O Fundidor", "O que Perdeu o Rosto"], ["carrasco", "O Carrasco", "O que Cumpriu Todas"], ["morvath", "Morvath", "O Prelado das Cinzas"]].forEach(([id, nome, t]) => {
  const v = el("video", { controls: true, playsInline: true, preload: "none", poster: `img/luta-${id}.webp`, width: 1280, height: 720, src: `video/luta-${id}.mp4` });
  v.setAttribute("aria-label", `Luta contra ${nome}`);
  $("#telas").append(el("figure", {}, v, el("figcaption", {}, el("b", { textContent: nome }), " ", el("span", { textContent: t }))));
});
document.addEventListener("play", (e) => document.querySelectorAll("video").forEach((v) => v !== e.target && v.pause()), true);

/* ---- os lugares ---- */
[["rio", "Rio de Brasas", "t"], ["arvore", "Avenida das Raízes", "g"], ["ossuario", "Ossuário da Vigília", "g"], ["basilica", "Basílica do Coração Velado", ""], ["guincho", "Torre-Farol", ""], ["oco", "Árvore da Velada", ""], ["chamas", "Pouso da Pira", "g"], ["subida", "Subida à Capela", "g"], ["santa", "Capela de Santa Cinza", "t"]].forEach(([id, nome, c]) =>
  $("#mosaico").append(el("figure", { className: c }, el("img", { src: `img/lugar-${id}.webp`, alt: "", loading: "lazy", width: 1280, height: 548 }), el("figcaption", { textContent: nome }))));

/* ---- a barra e o arquivo do lançamento ---- */
addEventListener("scroll", () => $(".barra").classList.toggle("cheia", scrollY > 80), { passive: true });
fetch("https://api.github.com/repos/Ald3b4r4n/mistress-of-blood-demo/releases/latest").then((r) => (r.ok ? r.json() : null)).then((d) => {
  const a = d && d.assets && d.assets.find((x) => /\.apk$/.test(x.name));
  if (!a) return;
  $("#apk").href = a.browser_download_url;
  $("#tam").textContent = `Versão ${String(d.tag_name).replace(/^v/, "")}, ${Math.round(a.size / 1048576)} MB. Android 7 ou superior, 64 bits. Compatível com tela de toque e controle.`;
}).catch(() => {});

/* ---- chuva e fagulhas do topo ---- */
const tela = $("#chuva"), pinta = tela.getContext("2d");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let L = 0, A = 0, anda = true, antes = 0;
  const gotas = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), v: 0.9 + Math.random() * 0.8 }));
  const brasas = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), v: 0.03 + Math.random() * 0.06, r: 0.8 + Math.random() * 1.8, f: Math.random() * 7 }));
  const mede = () => { const k = Math.min(devicePixelRatio || 1, 1.5); L = tela.clientWidth; A = tela.clientHeight; tela.width = L * k; tela.height = A * k; pinta.setTransform(k, 0, 0, k, 0, 0); };
  const quadro = (t) => {
    if (!anda) return;
    const dt = Math.min(0.05, (t - antes) / 1000); antes = t;
    pinta.clearRect(0, 0, L, A);
    pinta.strokeStyle = "rgba(214,196,208,.20)"; pinta.lineWidth = 1; pinta.beginPath();
    for (const g of gotas) { g.y += g.v * dt; g.x -= g.v * dt * 0.10; if (g.y > 1) { g.y = -0.05; g.x = Math.random() * 1.1; } pinta.moveTo(g.x * L, g.y * A); pinta.lineTo(g.x * L - 3, g.y * A + 24 * g.v); }
    pinta.stroke();
    for (const b of brasas) { b.y -= b.v * dt; if (b.y < 0) { b.y = 1; b.x = Math.random(); } const x = (b.x + Math.sin(t / 1400 + b.f) * 0.012) * L; pinta.fillStyle = `rgba(255,${130 + b.r * 30 | 0},60,${(0.35 + 0.35 * Math.sin(t / 260 + b.f)) * Math.min(1, b.y * 2)})`; pinta.beginPath(); pinta.arc(x, b.y * A, b.r, 0, 7); pinta.fill(); }
    requestAnimationFrame(quadro);
  };
  mede(); addEventListener("resize", mede);
  new IntersectionObserver(([e]) => { const v = anda; anda = e.isIntersecting; if (anda && !v) { antes = performance.now(); requestAnimationFrame(quadro); } }).observe(tela);
  requestAnimationFrame(quadro);
}
