"use strict";
const $ = (s) => document.querySelector(s);
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };

/* ---- os chefes ---- */
const CHEFES = [
  ["lobisomem", "Lobisomem da Lua Rubra", "O Uivo que Esvaziou as Ruas", "Cemitério Antigo", "#b99aff", "Abriu a cova de todos e não teve quem abrisse a sua. A fera guardava os mortos porque o homem nunca largou a pá.", "Esquiva Sombria", "Atravessa o golpe, no chão ou no ar, e dá o bote logo depois."],
  ["bertrand", "Bertrand", "O Faroleiro que Ficou", "Ponte da Torre-Farol", "#ffc26b", "Trancou a torre para ninguém descer pelo cabo e levou a chave para a ponte. O rei fala dentro dele. Às vezes ainda dá para ouvir o homem.", "A chave da torre", "Com ele não há alma para tomar. Só um fogo para manter aceso."],
  ["malvoris", "Rei Malvóris", "O Rei que não Aceitou a Morte", "Basílica do Coração Velado", "#ff9a58", "Há trezentos anos perdeu Vera Cruz e não desceu da sela. O desespero fez dele um monstro.", "Pulo Duplo", "A promessa que ele não quebrou sustenta os seus pés no ar."],
  ["guardiao", "Guardião de Brenhal", "O Portão que Respira", "Portões de Brenhal", "#7bf0ae", "Recebeu uma ordem e a cumpriu por trezentos anos. Só um rei podia mandá-lo descansar.", "Queda do Guardião", "O peso da espera dele cai com você, e os mortos agarram quem está em volta."],
  ["estrige", "A Estrige", "A Viúva das Brasas", "Copa da Floresta da Cinza", "#ffcf8f", "A mata adoeceu, e a caça sumiu: ela aprendeu a beber sangue e esqueceu o próprio canto. Nesta noite o fogo levou tudo, menos o ninho.", "Asas de Pano", "A capa abre e você plana. O ar quente leva para cima."],
  ["mae_do_poco", "A Mãe do Poço", "A Primeira que Chorou", "Vila de Cinzalta", "#a5d3ff", "Num inverno antigo ela desceu ao poço para buscar água, e ninguém ficou para puxar a corda. Chorou até a água subir.", "Fôlego dos Afogados", "Você anda no fundo da água, e o ar não acaba."],
  ["gaioleiro", "O Gaioleiro", "O que Nunca Pergunta o Nome", "Viaduto das Gaiolas", "#ffc784", "Trancou tanta gente que um dia trancaram a cabeça dele também, e ninguém guardou a chave.", "A Corrente", "Prende em argola, viga e gancho. Balança, solta e puxa alavanca de longe."],
  ["capitao", "Capitão da Vigília", "O que Ficou de Guarda", "Ossuário da Vigília", "#c9dcff", "A ordem era ninguém passar, e ninguém a desfez. Guardou a porta morto, com os homens debaixo dos pés.", "Investida do Vigia", "De escudo erguido, nada de frente o para. Parede oca cai."],
  ["balseiro", "O Balseiro", "O que Ninguém Veio Buscar", "Rio de Brasas", "#8ceed8", "Levava os mortos para a outra margem. Na última viagem o rio pegou fogo. Pôs as moedas nos próprios olhos, e ninguém veio remar.", "Passo do Balseiro", "A brasa segura os seus pés por um instante. Corra."],
  ["fundidor", "O Fundidor", "O que Perdeu o Rosto", "Rio de Brasas", "#ffb35c", "Fundia os sinos das aldeias. Mandaram que derretesse os elmos com os homens dentro. Ele guardou o rosto de cada um, até não achar mais o seu.", "Lâmina de Brasa", "O golpe carregado acende a espada. Ela abre raiz, teia e espinho."],
  ["vaelkhor", "Vaelkhor", "O Wendigo da Pira", "Clareira da Pira Negra", "#a9e58a", "Era o cervo que guardava Brenhal. Há dez invernos cravaram um machado nas costas dele. Nesta noite acenderam o fogo em volta.", "A Seiva", "Raiz morta cresce de novo e vira caminho."],
  ["carrasco", "O Carrasco", "O que Cumpriu Todas", "Subida à Capela", "#d3bcff", "A ordem chegou de manhã, e ele cravou o machado no guardião da mata. Dali em diante cumpriu todas, e não dormiu mais.", "Misericórdia", "Inimigo quase morto larga a luta. Um golpe o liberta e devolve vida."],
  ["morvath", "Morvath", "O Prelado das Cinzas", "Capela de Santa Cinza", "#ffdf9e", "Viu os seus homens morrerem na mata, um por um, e bebeu do cálice para não ver mais nada. Traiu a Vigília e acendeu a Pira.", "Corpo de Cinza", "O corpo se desfaz, passa pela grade e se refaz do outro lado."],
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
  ["mae_do_poco", "Grito do Poço", "A Mãe do Poço", "O grito vira onda: arrasta todos e apaga o fogo.", "#a5d3ff"],
  ["carrasco", "Corda do Carrasco", "O Carrasco", "As cordas içam os inimigos e os deixam lá em cima, para você bater.", "#ff6d72"],
  ["estrige", "Penas em Brasa", "A Estrige", "Abre as asas no ar e faz chover penas acesas.", "#dc9cff"],
  ["fundidor", "Bronze Derretido", "O Fundidor", "A espada vira metal vivo. Quem ela mata vira estátua.", "#ffa04a"],
  ["balseiro", "Última Travessia", "O Balseiro", "A barca dos mortos passa por cima de todos, com você a bordo.", "#5cf0cf"],
  ["capitao", "Carga da Vigília", "O Capitão", "Cinco soldados de luz avançam com você. Nada fica de pé.", "#ffeab4"],
  ["vaelkhor", "Galhada da Mata", "Vaelkhor", "A mata prende todos no alto, e a vida deles vem para você.", "#a4f57d"],
  ["morvath", "Passo de Cinza", "Morvath", "Você vira cinza, atravessa todos, e eles explodem atrás de você.", "#ffb877"],
  ["gaioleiro", "Gancho do Carcereiro", "O Gaioleiro", "Fisga: o leve vem até você, ao pesado você voa.", "#ffb14f"],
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
  $("#tam").textContent = `Versão ${String(d.tag_name).replace(/^v/, "")}, ${Math.round(a.size / 1048576)} MB. Android 7 ou mais novo, de 64 bits. No toque ou no controle.`;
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
