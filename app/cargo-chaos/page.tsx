"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- Vinext needs document navigation back to homepage sections. */

import { useEffect, useState } from "react";
import { languageOptions, translations, type Locale } from "../i18n";
import { HeaderNavigation } from "../HeaderNavigation";
import { CaseEvidence } from "../CaseEvidence";
import { CaseMobileNavigation } from "../CaseMobileNavigation";
import { useCaseScrollReveal } from "../useCaseScrollReveal";
import "../caseScrollReveal.css";
import "./cargo-chaos.css";

const links = [
  { id: "projetos", key: "projects" },
  { id: "sobre-mim", key: "about" },
  { id: "serviços", key: "services" },
  { id: "contato", key: "contact" },
] as const;
const anchors = ["overview", "gameplay", "journey", "worlds", "system"] as const;

const copy = {
  pt: {
    nav: ["Visão geral", "HUD", "Jornada", "Cenários", "Sistema"],
    eyebrow: "Game UI/UX · Desktop · Cooperativo",
    heroTitle: "Quando tudo se move, a interface precisa ficar no lugar.",
    heroBody: "Cargo Chaos transforma uma mudança de casa em uma corrida cooperativa. Meu trabalho foi dar ritmo, orientação e clareza a cada decisão sem roubar a cena da partida.",
    explore: "Explorar o case", role: "Atuação", roleValue: "UI/UX de jogo", surface: "Plataforma", surfaceValue: "Desktop", focus: "Foco", focusValue: "HUD, menus e lobby",
    overviewLabel: "01 / A experiência", overviewTitle: "Um sofá, quatro jogadores e um objetivo em comum.",
    overviewBody: "A fantasia de Cargo Chaos é simples: mover objetos sob pressão, improvisar rotas e colaborar. O desafio de interface é mais delicado. Em meio a cores, personagens e obstáculos, cada jogador precisa saber o que falta entregar, quanto tempo resta e qual ação está disponível naquele instante.",
    overviewQuote: "A interface entra em cena para orientar. O jogo continua sendo o protagonista.",
    gameplayLabel: "02 / HUD em jogo", gameplayTitle: "Informação em movimento. Leitura em um segundo.",
    gameplayBody: "A HUD foi aplicada ao contexto real da partida. A hierarquia privilegia o objetivo coletivo, o relógio e o estado da equipe; instruções de controle ficam nas bordas, perto da ação que apoiam.", mockupLabel: "Mockup de gameplay", gameplayCaption: "Gameplay / Cargo Chaos", heroImageAlt: "Arte de abertura de Cargo Chaos com a equipe carregando um sofá em uma rua colorida", caseNavigation: "Navegação do case Cargo Chaos", paletteLabels: ["JOGAR", "ENERGIA", "FOCO", "EQUIPE", "BASE"],
    hud: [
      ["Missão e progresso", "A agenda resume o objetivo e mostra entregas concluídas sem abrir outro painel."],
      ["Tempo compartilhado", "O cronômetro ocupa o topo central: uma referência comum para toda a equipe."],
      ["Equipe reconhecível", "Cor, avatar e identificador mantêm os quatro participantes distinguíveis em segundos."],
      ["Itens da entrega", "A lista transforma objetos do cenário em uma checklist visível durante a ação."],
      ["Comandos contextuais", "As instruções ficam próximas das áreas de ação, com teclas e verbos explícitos."],
    ],
    journeyLabel: "03 / Da entrada à partida", journeyTitle: "O jogo começa antes do primeiro objeto.",
    journeyBody: "O caminho entre menu, escolha de modo e lobby define a expectativa da sessão. Mantive uma ação principal evidente, opções secundárias familiares e o estado da sala legível antes de iniciar.",
    menuLabels: ["Menu principal", "Escolha de modo", "Lobby cooperativo"],
    menuBodies: ["Jogar recebe o maior peso visual. Configurações, créditos e saída continuam disponíveis sem competir pelo foco.", "Solo, criar sala, entrar e explorar lobbies aparecem como escolhas distintas, com descrição curta.", "Código, participantes, espaços vazios e modo selecionado são apresentados antes da ação de iniciar."],
    flowTitle: "Uma jornada curta para chegar ao jogo.", flowSteps: ["Abrir o jogo", "Escolher modo", "Criar ou entrar", "Conferir a equipe", "Começar partida"],
    worldsLabel: "04 / O mundo continua", worldsTitle: "A mesma linguagem pode atravessar novos mapas.",
    worldsBody: "Do interior da casa a espaços mais abertos, a HUD precisa manter posição e contraste. Estes cenários são estudos visuais adicionais para explorar essa continuidade; as telas de gameplay e menus acima são os materiais do projeto.",
    worldNames: ["Terraço em mudança", "Doca de entregas"], worldTypes: ["Conceito de cenário", "Conceito de cenário"],
    systemLabel: "05 / Sistema visual", systemTitle: "Brincadeira na forma. Precisão na função.",
    systemBody: "O mundo é luminoso e cheio de movimento. Por isso, a interface usa placas escuras para informação persistente, amarelo para ações principais e sinais de estado com forma além da cor.",
    principles: [
      ["Hierarquia sem pausa", "Objetivo, tempo e progresso visíveis enquanto a partida acontece."],
      ["Feedback redundante", "Cor, ícone, texto e preenchimento comunicam estado em conjunto."],
      ["Controles reconhecíveis", "Tecla e verbo lado a lado reduzem a consulta e ajudam na aprendizagem."],
    ],
    nextLabel: "O que eu validaria", nextTitle: "A próxima mudança é observar jogadores reais.",
    nextBody: "O case apresenta a direção de UI e UX. Em uma rodada de teste, eu observaria se novos jogadores localizam rapidamente o próximo objeto, distinguem colegas e entendem os controles durante momentos de pressão. Também verificaria contraste da HUD nos cenários mais claros e mais escuros.",
    endTitle: "Vamos criar uma experiência que dá vontade de jogar?", endBody: "Converso sobre interfaces que tornam sistemas complexos fáceis de entender — e divertidos de usar.", endCta: "Vamos conversar", back: "Voltar ao portfólio",
  },
  en: {
    nav: ["Overview", "HUD", "Journey", "Worlds", "System"], eyebrow: "Game UI/UX · Desktop · Co-op",
    heroTitle: "When everything moves, the interface must stay grounded.", heroBody: "Cargo Chaos turns moving house into a cooperative race. My role was to bring rhythm, guidance and clarity to each decision without stealing the spotlight from play.", explore: "Explore the case", role: "Role", roleValue: "Game UI/UX", surface: "Platform", surfaceValue: "Desktop", focus: "Focus", focusValue: "HUD, menus and lobby",
    overviewLabel: "01 / Experience", overviewTitle: "One sofa, four players and a shared goal.", overviewBody: "Cargo Chaos has a simple fantasy: move objects under pressure, improvise routes and cooperate. The interface challenge is more delicate. Amid color, characters and obstacles, each player needs to know what remains, how much time is left and which action is available now.", overviewQuote: "The interface provides orientation. The game remains the protagonist.",
    gameplayLabel: "02 / In-game HUD", gameplayTitle: "Moving information. One-second reading.", gameplayBody: "The HUD is shown in a live match context. The hierarchy prioritizes the shared objective, timer and team state; control hints stay at the edges, near the action they support.", mockupLabel: "Gameplay mockup", gameplayCaption: "Gameplay / Cargo Chaos", heroImageAlt: "Cargo Chaos cover art showing the team carrying a sofa through a colorful street", caseNavigation: "Cargo Chaos case navigation", paletteLabels: ["PLAY", "ENERGY", "FOCUS", "TEAM", "GROUND"],
    hud: [["Mission and progress", "The agenda summarizes the objective and shows completed deliveries without opening another panel."], ["Shared time", "The timer sits at the top center: a common reference for the whole team."], ["Recognizable team", "Color, avatar and identifier distinguish four participants at a glance."], ["Delivery items", "The list turns objects in the scene into a visible checklist during play."], ["Contextual controls", "Instructions stay near action areas, pairing keys with explicit verbs."]],
    journeyLabel: "03 / From entry to play", journeyTitle: "The game starts before the first object moves.", journeyBody: "The route through menu, mode and lobby sets the session expectation. A clear primary action, familiar secondary options and readable room state prepare players to start.", menuLabels: ["Main menu", "Mode selection", "Co-op lobby"], menuBodies: ["Play carries the most visual weight. Settings, credits and exit remain available without competing.", "Solo, create, join and browse appear as distinct options with short explanations.", "Room code, players, empty slots and selected mode are visible before starting."], flowTitle: "A short path into play.", flowSteps: ["Open game", "Choose mode", "Create or join", "Check team", "Start match"],
    worldsLabel: "04 / A world that grows", worldsTitle: "One visual language across new maps.", worldsBody: "From interiors to open areas, the HUD needs consistent position and contrast. These are additional visual concepts exploring that continuity; the gameplay and menu screens above are the project materials.", worldNames: ["Rooftop move", "Delivery dock"], worldTypes: ["Environment concept", "Environment concept"],
    systemLabel: "05 / Visual system", systemTitle: "Playful in form. Precise in function.", systemBody: "The world is bright and busy. Dark panels hold persistent information, yellow marks primary actions and state signals combine shape with color.", principles: [["Hierarchy without pausing", "Objective, time and progress remain visible during play."], ["Redundant feedback", "Color, icon, text and fill communicate state together."], ["Recognizable controls", "Key and verb together reduce lookup and support learning."]],
    nextLabel: "What I would validate", nextTitle: "The next move is watching real players.", nextBody: "This case presents the UI/UX direction. In testing, I would check whether newcomers quickly find the next object, distinguish teammates and understand controls under pressure. I would also review HUD contrast across light and dark maps.", endTitle: "Let's make an experience worth playing.", endBody: "I work on interfaces that make complex systems understandable and enjoyable.", endCta: "Let's talk", back: "Back to portfolio",
  },
  es: {
    nav: ["Resumen", "HUD", "Recorrido", "Escenarios", "Sistema"], eyebrow: "UI/UX de juegos · Escritorio · Cooperativo",
    heroTitle: "Cuando todo se mueve, la interfaz debe orientar.", heroBody: "Cargo Chaos convierte una mudanza en una carrera cooperativa. Mi trabajo fue aportar ritmo y claridad a cada decisión sin quitar protagonismo al juego.", explore: "Explorar el caso", role: "Rol", roleValue: "UI/UX de juegos", surface: "Plataforma", surfaceValue: "Escritorio", focus: "Enfoque", focusValue: "HUD, menús y sala",
    overviewLabel: "01 / Experiencia", overviewTitle: "Un sofá, cuatro jugadores y una meta común.", overviewBody: "La premisa es sencilla: mover objetos bajo presión, improvisar rutas y colaborar. Entre colores, personajes y obstáculos, cada jugador debe saber qué falta, cuánto tiempo queda y qué acción puede hacer.", overviewQuote: "La interfaz orienta. El juego sigue siendo protagonista.",
    gameplayLabel: "02 / HUD en juego", gameplayTitle: "Información en movimiento. Lectura inmediata.", gameplayBody: "El HUD aparece dentro del contexto de una partida. La jerarquía prioriza objetivo, reloj y equipo; las pistas de control permanecen cerca de la acción.", mockupLabel: "Mockup de la partida", gameplayCaption: "Partida / Cargo Chaos", heroImageAlt: "Arte de Cargo Chaos con el equipo transportando un sofá por una calle colorida", caseNavigation: "Navegación del caso Cargo Chaos", paletteLabels: ["JUGAR", "ENERGÍA", "FOCO", "EQUIPO", "BASE"], hud: [["Misión y progreso", "La agenda resume el objetivo y las entregas completadas."], ["Tiempo compartido", "El cronómetro central es una referencia para todos."], ["Equipo reconocible", "Color, avatar e identificador distinguen a cada participante."], ["Objetos por entregar", "La lista convierte objetos del mapa en una verificación visible."], ["Controles contextuales", "Teclas y verbos aparecen cerca de las acciones."]],
    journeyLabel: "03 / Del inicio a la partida", journeyTitle: "El juego empieza antes de mover el primer objeto.", journeyBody: "El recorrido por menú, modo y sala prepara la sesión con una acción principal clara y el estado del grupo visible.", menuLabels: ["Menú principal", "Elegir modo", "Sala cooperativa"], menuBodies: ["Jugar destaca sin ocultar las opciones secundarias.", "Solo, crear, entrar y buscar son opciones diferenciadas.", "Código, participantes, espacios y modo se muestran antes de empezar."], flowTitle: "Un camino breve hacia la partida.", flowSteps: ["Abrir juego", "Elegir modo", "Crear o entrar", "Revisar equipo", "Comenzar"],
    worldsLabel: "04 / El mundo continúa", worldsTitle: "Un mismo lenguaje para nuevos mapas.", worldsBody: "El HUD mantiene su lugar y contraste entre interiores y zonas abiertas. Estos escenarios son conceptos visuales adicionales; las pantallas anteriores son material del proyecto.", worldNames: ["Mudanza en la azotea", "Muelle de entregas"], worldTypes: ["Concepto de escenario", "Concepto de escenario"],
    systemLabel: "05 / Sistema visual", systemTitle: "Lúdico en forma. Preciso en función.", systemBody: "El mundo es luminoso y activo. Los paneles oscuros sostienen información, el amarillo marca acciones principales y las señales combinan forma y color.", principles: [["Jerarquía sin pausa", "Objetivo, tiempo y progreso visibles durante el juego."], ["Feedback redundante", "Color, icono, texto y relleno comunican el estado."], ["Controles reconocibles", "Tecla y verbo juntos facilitan el aprendizaje."]],
    nextLabel: "Qué validaría", nextTitle: "El siguiente paso es observar a jugadores reales.", nextBody: "El caso presenta la dirección de UI/UX. Probaría si los nuevos jugadores localizan objetos, distinguen compañeros y entienden controles bajo presión, además del contraste del HUD en distintos mapas.", endTitle: "Creemos una experiencia que invite a jugar.", endBody: "Diseño interfaces que hacen comprensibles y divertidos los sistemas complejos.", endCta: "Hablemos", back: "Volver al portafolio",
  },
  zh: {
    nav: ["概览", "HUD", "旅程", "场景", "系统"], eyebrow: "游戏 UI/UX · 桌面端 · 合作",
    heroTitle: "当一切都在移动，界面必须提供方向。", heroBody: "Cargo Chaos 把搬家变成合作竞赛。我的任务是在不抢走游戏焦点的前提下，让每个决定更清晰、更有节奏。", explore: "探索案例", role: "职责", roleValue: "游戏 UI/UX", surface: "平台", surfaceValue: "桌面端", focus: "重点", focusValue: "HUD、菜单与房间",
    overviewLabel: "01 / 体验", overviewTitle: "一张沙发、四名玩家、一个共同目标。", overviewBody: "游戏的核心是限时搬运、寻找路线和相互合作。界面需要让玩家在丰富的场景中迅速读懂剩余任务、时间和当前操作。", overviewQuote: "界面负责引导，游戏仍是主角。",
    gameplayLabel: "02 / 游戏 HUD", gameplayTitle: "信息在移动，一眼就能读懂。", gameplayBody: "HUD 展示了对局中的操作情境。信息层级优先呈现共同目标、计时和队伍状态，操作提示位于行动附近。", mockupLabel: "游戏画面样机", gameplayCaption: "游戏画面 / Cargo Chaos", heroImageAlt: "Cargo Chaos 封面图：队员们在色彩鲜艳的街道上搬运沙发", caseNavigation: "Cargo Chaos 案例导航", paletteLabels: ["开始", "活力", "专注", "团队", "基础"], hud: [["任务与进度", "目标和已完成的搬运始终可见。"], ["共同计时", "中央计时器为全队提供统一参考。"], ["清晰的队伍", "颜色、头像和编号帮助区分四名玩家。"], ["物品清单", "将场景里的物品转化为可视的待办列表。"], ["情境操作", "按键与动作文字并列，靠近对应区域。"]],
    journeyLabel: "03 / 从进入到开局", journeyTitle: "游戏在搬起第一件物品前就已开始。", journeyBody: "菜单、模式选择和房间状态共同建立清晰的开局预期。", menuLabels: ["主菜单", "模式选择", "合作房间"], menuBodies: ["突出开始游戏，同时保留其他选项。", "单人、创建、加入和浏览各有说明。", "开局前显示代码、成员、空位和模式。"], flowTitle: "快速进入游戏。", flowSteps: ["打开游戏", "选择模式", "创建或加入", "确认队伍", "开始对局"],
    worldsLabel: "04 / 延展世界", worldsTitle: "统一语言适配新地图。", worldsBody: "HUD 在室内外场景都应保持位置和对比度。这些是新增的场景视觉概念；上面的游戏与菜单截图来自项目。", worldNames: ["屋顶搬运", "港口配送"], worldTypes: ["场景概念", "场景概念"],
    systemLabel: "05 / 视觉系统", systemTitle: "形式有趣，功能精准。", systemBody: "场景明亮且繁忙。深色面板承载持续信息，黄色强调主要操作，状态同时使用形状与颜色。", principles: [["无需暂停的层级", "目标、时间和进度始终可见。"], ["多重反馈", "颜色、图标、文字和填充一起传达状态。"], ["易懂的操作", "按键与动词并列，降低学习成本。"]],
    nextLabel: "下一步验证", nextTitle: "观察真实玩家的行动。", nextBody: "本案例展示 UI/UX 方向。下一步会测试新玩家能否找到目标物品、辨认队友、在压力下理解操作，并检查不同明暗场景中的 HUD 对比度。", endTitle: "一起创造令人想玩的体验。", endBody: "让复杂系统变得易懂又有趣。", endCta: "联系我们", back: "返回作品集",
  },
} as const;

const menuImages = ["/cargo-chaos/main-menu.png", "/cargo-chaos/play-menu.png", "/cargo-chaos/lobby.png"];
const mapImages = ["/cargo-chaos/map-rooftop-gameplay.png", "/cargo-chaos/map-harbor-gameplay.png"];

function CargoMonitor({ src, alt }: { src: string; alt: string }) {
  return <div className="cc-monitor" role="img" aria-label={alt}>
    <img className="cc-monitor-hardware" src="/cargo-chaos/monitor-photoreal.png" alt="" loading="lazy" />
    <div className="cc-monitor-screen"><img src={src} alt="" loading="lazy" /></div>
  </div>;
}

export default function CargoChaosCase() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const t = copy[locale];
  const portfolio = translations[locale];

  useCaseScrollReveal(
    ".cc-case",
    [
      ".cc-index",
      ".cc-intro-grid > div",
      ".cc-heading > *",
      ".cc-gameplay-shot",
      ".cc-hud-grid article",
      ".cc-flow",
      ".cc-menu-gallery figure",
      ".cc-world-grid figure",
      ".cc-palette > div",
      ".cc-principles article",
      ".cc-next",
      ".case-evidence__intro",
      ".case-evidence__decisions",
      ".case-evidence__plan",
      ".cc-footer .cc-wrap > img",
      ".cc-footer .cc-wrap > h2",
      ".cc-footer .cc-wrap > p",
      ".cc-footer .cc-wrap > a",
    ].join(","),
  );

  useEffect(() => {
    try { const stored = localStorage.getItem("portfolio-language"); if (languageOptions.some((item) => item.code === stored)) setLocale(stored as Locale); } catch { /* default locale */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : locale === "zh" ? "zh-CN" : locale;
    document.title = `Cargo Chaos — ${locale === "pt" ? "Estudo de caso" : locale === "es" ? "Caso de estudio" : locale === "zh" ? "设计案例" : "Case study"} | Nicolas Querci`;
    try { localStorage.setItem("portfolio-language", locale); } catch { /* visit-only */ }
  }, [locale]);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => { for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id); }, { rootMargin: "-20% 0px -55% 0px" });
    anchors.forEach((id) => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);

  return <main className="cc-case">
    <header className="site-header site-header-expanded cc-site-header" aria-label={portfolio.ui.header}>
      <a href="/" className="site-logo" aria-label={portfolio.ui.home}><img src="/logo.png" alt="" width="30" height="30" /></a>
      <HeaderNavigation label={portfolio.ui.navigation} openLabel={portfolio.ui.openMenu} closeLabel={portfolio.ui.closeMenu} onOpen={() => setLanguageOpen(false)}>{links.map((item) => <a key={item.id} href={`/#${item.id}`} className={item.id === "projetos" ? "is-active" : undefined} aria-current={item.id === "projetos" ? "page" : undefined}>{portfolio.nav[item.key]}</a>)}</HeaderNavigation>
      <div className="language-selector"><button className="language-button" type="button" aria-label={portfolio.ui.selectLanguage} aria-expanded={languageOpen} aria-controls="cargo-language-dropdown" onClick={() => setLanguageOpen(!languageOpen)}><span className="language-icon" aria-hidden="true" /></button><div id="cargo-language-dropdown" className={`language-dropdown${languageOpen ? " is-open" : ""}`} aria-hidden={!languageOpen} inert={!languageOpen}>{languageOptions.map((item) => <button key={item.code} type="button" lang={item.lang} aria-current={locale === item.code ? "true" : undefined} onClick={() => { setLocale(item.code); setLanguageOpen(false); }}>{item.label}</button>)}</div></div>
    </header>
    <div className="cc-project-nav"><div className="cc-project-nav-inner"><a href="#top" aria-label="Cargo Chaos"><img src="/cargo-chaos/logo-main.png" alt="Cargo Chaos" /></a><CaseMobileNavigation label={t.caseNavigation} openLabel={portfolio.ui.openMenu} closeLabel={portfolio.ui.closeMenu} items={anchors.map((id, i) => ({ id, label: t.nav[i] }))} activeSection={activeSection} onOpen={() => setLanguageOpen(false)} /></div></div>

    <section id="top" className="cc-hero"><img src="/cargo-chaos/splash-figma-224-183.png" alt={t.heroImageAlt} fetchPriority="high" /><div className="cc-hero-scroll"><span>{t.eyebrow}</span><a href="#overview">↓ {t.explore}</a></div></section>
    <section id="overview" className="cc-intro cc-section"><div className="cc-wrap"><div className="cc-index"><span>{t.overviewLabel}</span><span>✳</span></div><div className="cc-intro-grid"><div><span className="cc-eyebrow">{t.eyebrow}</span><h1>{t.heroTitle}</h1><p className="cc-lead">{t.heroBody}</p><blockquote>{t.overviewQuote}</blockquote></div><div className="cc-intro-aside"><h2>{t.overviewTitle}</h2><p>{t.overviewBody}</p><div className="cc-meta"><div><small>{t.role}</small><strong>{t.roleValue}</strong></div><div><small>{t.surface}</small><strong>{t.surfaceValue}</strong></div><div><small>{t.focus}</small><strong>{t.focusValue}</strong></div></div></div></div></div></section>

    <section id="gameplay" className="cc-gameplay cc-section"><div className="cc-wrap"><div className="cc-index"><span>{t.gameplayLabel}</span><span>✳</span></div><div className="cc-heading"><h2>{t.gameplayTitle}</h2><p>{t.gameplayBody}</p></div></div><figure className="cc-gameplay-shot"><CargoMonitor src="/cargo-chaos/gameplay-original.png" alt={t.mockupLabel} /><figcaption>{t.gameplayCaption}</figcaption></figure><div className="cc-wrap"><div className="cc-hud-grid">{t.hud.map(([title, body], i) => <article key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>

    <section id="journey" className="cc-journey cc-section"><div className="cc-wrap"><div className="cc-index"><span>{t.journeyLabel}</span><span>✳</span></div><div className="cc-heading"><h2>{t.journeyTitle}</h2><p>{t.journeyBody}</p></div><div className="cc-flow"><h3>{t.flowTitle}</h3><ol>{t.flowSteps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol></div><div className="cc-menu-gallery">{menuImages.map((image, i) => <figure key={image} className={i === 0 ? "is-featured" : undefined}><CargoMonitor src={image} alt={t.menuLabels[i]} /><figcaption><span>{String(i + 1).padStart(2, "0")} / {t.menuLabels[i]}</span><p>{t.menuBodies[i]}</p></figcaption></figure>)}</div></div></section>

    <section id="worlds" className="cc-worlds cc-section"><div className="cc-wrap"><div className="cc-index"><span>{t.worldsLabel}</span><span>✳</span></div><div className="cc-heading"><h2>{t.worldsTitle}</h2><p>{t.worldsBody}</p></div><div className="cc-world-grid">{mapImages.map((image, i) => <figure key={image}><div className="cc-map-visual"><img src={image} alt={t.worldNames[i]} loading="lazy" /></div><figcaption><strong>{t.worldNames[i]}</strong><span>{t.worldTypes[i]}</span></figcaption></figure>)}</div></div></section>

    <section id="system" className="cc-system cc-section"><div className="cc-wrap"><div className="cc-index"><span>{t.systemLabel}</span><span>✳</span></div><div className="cc-heading"><h2>{t.systemTitle}</h2><p>{t.systemBody}</p></div><div className="cc-palette">{["#FFC928", "#FF792D", "#25212C", "#4BAEF5", "#F4E7D4"].map((color, i) => <div key={color}><span>{color}</span><strong>{t.paletteLabels[i]}</strong></div>)}</div><div className="cc-principles">{t.principles.map(([title, body], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div><div className="cc-next"><span>{t.nextLabel}</span><h3>{t.nextTitle}</h3><p>{t.nextBody}</p></div></div></section>

    <CaseEvidence caseId="cargo" locale={locale} />
    <footer className="cc-footer"><div className="cc-wrap"><div className="cc-footer-main"><img src="/cargo-chaos/logo-main.png" alt="" /><h2>{t.endTitle}</h2><p>{t.endBody}</p><a href="/#contato">{t.endCta}</a></div><div className="cc-footer-bottom"><span>NICOLAS QUERCI / 2026</span><a href="/#projetos">{t.back} <span aria-hidden="true">↑</span></a></div></div></footer>
  </main>;
}
