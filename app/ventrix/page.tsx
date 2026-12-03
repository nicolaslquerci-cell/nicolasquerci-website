"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- Vinext needs document navigation back to homepage sections. */

import { useEffect, useState } from "react";
import { languageOptions, translations, type Locale } from "../i18n";
import { HeaderNavigation } from "../HeaderNavigation";
import { CaseEvidence } from "../CaseEvidence";
import { CaseMobileNavigation } from "../CaseMobileNavigation";
import { useCaseScrollReveal } from "../useCaseScrollReveal";
import "../caseScrollReveal.css";
import "./ventrix.css";
import "./showcase.css";

const portfolioLinks = [
  { id: "projetos", key: "projects" },
  { id: "sobre-mim", key: "about" },
  { id: "serviços", key: "services" },
  { id: "contato", key: "contact" },
] as const;
const sections = ["overview", "research", "flow", "solution", "process"] as const;

type Copy = {
  nav: [string, string, string, string, string]; navLabel: string; topLabel: string;
  eyebrow: string; hero: string; heroAccent: string; heroBody: string; explore: string;
  role: string; roleValue: string; product: string; productValue: string; stage: string; stageValue: string;
  overviewLabel: string; overviewTitle: string; overviewBody: string; overviewAside: string; overviewCaption: string;
  researchLabel: string; researchTitle: string; researchBody: string; researchItems: { number: string; title: string; body: string }[];
  solutionLabel: string; solutionTitle: string; solutionBody: string; featureItems: { number: string; title: string; body: string }[];
  processLabel: string; processTitle: string; processBody: string; steps: { number: string; title: string; body: string }[];
  outcomeLabel: string; outcomeTitle: string; outcomeBody: string; outcomePoints: string[];
  endTitle: string; endBody: string; endCta: string; back: string;
};

const copy: Record<Locale, Copy> = {
  pt: {
    nav: ["Visão geral", "Pesquisa", "User flow", "Solução", "Processo"], navLabel: "Navegação do case Ventrix", topLabel: "Voltar ao início do case Ventrix",
    eyebrow: "PRODUCT DESIGN / FINTECH", hero: "Operar exige", heroAccent: "clareza.", heroBody: "Uma experiência de negociação que torna contexto, decisão e risco visíveis no mesmo lugar.", explore: "Explorar o case",
    role: "Meu papel", roleValue: "Estratégia de produto · UX/UI", product: "Produto", productValue: "Plataforma de operações · desktop e mobile", stage: "Estágio", stageValue: "Conceito e protótipo",
    overviewLabel: "01 / O desafio", overviewTitle: "A interface não deve tornar o risco invisível.", overviewBody: "Ventrix é um conceito de plataforma para operações de prazo fixo sobre ativos financeiros. Nesse tipo de fluxo, a pessoa precisa entender o mercado, definir uma operação e reconhecer a possibilidade de perda antes de confirmar. O projeto explora uma interface que reúne essas informações sem competir pela atenção.", overviewAside: "Uma decisão informada precisa caber na mesma tela que a ação.", overviewCaption: "Direção visual a partir da identidade Ventrix",
    researchLabel: "02 / Pesquisa", researchTitle: "As perguntas vêm antes do gráfico.", researchBody: "Para orientar o conceito, organizei hipóteses a investigar em entrevistas e testes de compreensão. Elas direcionam a arquitetura da informação e deixam claro o que ainda precisa ser validado com pessoas reais.", researchItems: [
      { number: "01", title: "O que está em jogo?", body: "Verificar se o valor exposto e a possibilidade de perda são compreendidos antes da confirmação." },
      { number: "02", title: "Onde nasce a confiança?", body: "Entender quais dados de mercado e estados da operação ajudam a pessoa a se orientar." },
      { number: "03", title: "Quando a interface atrapalha?", body: "Observar se excesso de sinais, cores e chamadas de ação aumenta a carga cognitiva." },
    ],
    solutionLabel: "04 / Solução", solutionTitle: "Uma plataforma com hierarquia para pensar e agir.", solutionBody: "O protótipo aproxima leitura do mercado, configuração da operação e revisão do risco. Cada bloco tem uma função clara, com contraste suficiente para destacar o que muda a decisão.", featureItems: [
      { number: "01", title: "Mercado em contexto", body: "Ativo, preço, variação e gráfico compartilham a mesma área. A visualização apoia a leitura, sem prometer um resultado." },
      { number: "02", title: "Operação em etapas", body: "Valor, prazo e direção aparecem em sequência, antes do resumo final. A ação exige uma revisão consciente." },
      { number: "03", title: "Risco visível", body: "A exposição máxima fica perto da confirmação, em linguagem direta, para evitar que o custo da decisão se perca na interface." },
    ],
    processLabel: "05 / Processo", processTitle: "Da identidade à experiência.", processBody: "Usei a marca original como ponto de partida e construí um sistema visual para uma interface densa: poucas cores, tipografia legível, componentes consistentes e estados de atenção bem definidos.", steps: [
      { number: "01", title: "Enquadrar", body: "Definir tarefa, contexto e risco presente na jornada." },
      { number: "02", title: "Estruturar", body: "Separar leitura, configuração e confirmação em blocos claros." },
      { number: "03", title: "Prototipar", body: "Aplicar a identidade da Ventrix ao terminal e aos estados de operação." },
      { number: "04", title: "Validar", body: "Testar compreensão do risco e fluidez da revisão com usuários." },
    ],
    outcomeLabel: "06 / Próximos passos", outcomeTitle: "Clareza é uma hipótese que precisa ser testada.", outcomeBody: "O resultado é um protótipo visual e uma direção de design para a plataforma. A etapa seguinte é observar pessoas usando o fluxo, medir a compreensão do risco e ajustar os pontos de decisão antes de qualquer lançamento.", outcomePoints: ["Teste de compreensão", "Revisão de acessibilidade", "Iteração do fluxo de confirmação"],
    endTitle: "Produtos complexos também podem ser claros.", endBody: "Vamos conversar sobre como transformar decisões difíceis em experiências compreensíveis.", endCta: "Vamos conversar", back: "Voltar aos projetos",
  },
  en: {
    nav: ["Overview", "Research", "User flow", "Solution", "Process"], navLabel: "Ventrix case navigation", topLabel: "Back to the top of the Ventrix case",
    eyebrow: "PRODUCT DESIGN / FINTECH", hero: "Trading calls for", heroAccent: "clarity.", heroBody: "A trading experience that keeps context, decisions and risk visible in one place.", explore: "Explore the case",
    role: "My role", roleValue: "Product strategy · UX/UI", product: "Product", productValue: "Desktop and mobile trading platform", stage: "Stage", stageValue: "Concept and prototype",
    overviewLabel: "01 / The challenge", overviewTitle: "The interface should not hide risk.", overviewBody: "Ventrix is a concept platform for fixed-duration trades on financial assets. People need to understand the market, set up a trade and recognize the possibility of loss before confirming it. The project explores an interface that brings these decisions together without competing for attention.", overviewAside: "An informed decision belongs on the same screen as the action.", overviewCaption: "Visual direction based on the Ventrix identity",
    researchLabel: "02 / Research", researchTitle: "Questions before charts.", researchBody: "I organized hypotheses to explore through interviews and comprehension testing. They inform the information architecture and make clear what still needs validation with real people.", researchItems: [
      { number: "01", title: "What is at stake?", body: "Check whether the amount at risk and possibility of loss are understood before confirmation." },
      { number: "02", title: "Where does confidence come from?", body: "Understand which market data and trade states help people orient themselves." },
      { number: "03", title: "When does UI get in the way?", body: "Observe whether excessive signals, colors and calls to action increase cognitive load." },
    ],
    solutionLabel: "04 / Solution", solutionTitle: "A platform designed to think before acting.", solutionBody: "The prototype brings market reading, trade setup and risk review together. Each area has a clear job, with enough contrast to highlight what affects the decision.", featureItems: [
      { number: "01", title: "Market in context", body: "Asset, price, change and chart share one space. The visualization supports reading without promising an outcome." },
      { number: "02", title: "Trade in steps", body: "Amount, duration and direction appear in sequence before the final summary. The action requires a conscious review." },
      { number: "03", title: "Visible risk", body: "Maximum exposure sits close to confirmation, in plain language, so the cost of a decision remains visible." },
    ],
    processLabel: "05 / Process", processTitle: "From identity to experience.", processBody: "I used the original brand as a starting point and built a visual system for a dense interface: restrained color, readable type, consistent components and clear attention states.", steps: [
      { number: "01", title: "Frame", body: "Define task, context and risk in the journey." }, { number: "02", title: "Structure", body: "Separate reading, setup and confirmation into clear areas." }, { number: "03", title: "Prototype", body: "Apply the Ventrix identity to the terminal and trade states." }, { number: "04", title: "Validate", body: "Test risk comprehension and review flow with users." },
    ],
    outcomeLabel: "06 / Next steps", outcomeTitle: "Clarity is a hypothesis to test.", outcomeBody: "The result is a visual prototype and a design direction for the platform. The next step is observing people using the flow, measuring risk comprehension and refining decisions before launch.", outcomePoints: ["Comprehension testing", "Accessibility review", "Confirmation flow iteration"],
    endTitle: "Complex products can be clear.", endBody: "Let's discuss how to turn difficult decisions into understandable experiences.", endCta: "Let's talk", back: "Back to projects",
  },
  es: {
    nav: ["Resumen", "Investigación", "Flujo", "Solución", "Proceso"], navLabel: "Navegación del caso Ventrix", topLabel: "Volver al inicio del caso Ventrix",
    eyebrow: "DISEÑO DE PRODUCTO / FINTECH", hero: "Operar requiere", heroAccent: "claridad.", heroBody: "Una experiencia de negociación que reúne contexto, decisión y riesgo en un mismo lugar.", explore: "Explorar el caso",
    role: "Mi papel", roleValue: "Estrategia de producto · UX/UI", product: "Producto", productValue: "Plataforma de operaciones · escritorio y móvil", stage: "Etapa", stageValue: "Concepto y prototipo",
    overviewLabel: "01 / El desafío", overviewTitle: "La interfaz no debe ocultar el riesgo.", overviewBody: "Ventrix es un concepto de plataforma para operaciones de plazo fijo sobre activos financieros. Antes de confirmar, la persona necesita entender el mercado, configurar la operación y reconocer la posibilidad de pérdida. El proyecto explora una interfaz que reúne estas decisiones sin competir por la atención.", overviewAside: "Una decisión informada debe compartir pantalla con la acción.", overviewCaption: "Dirección visual basada en la identidad Ventrix",
    researchLabel: "02 / Investigación", researchTitle: "Preguntas antes que gráficos.", researchBody: "Organicé hipótesis para investigar mediante entrevistas y pruebas de comprensión. Orientan la arquitectura de información y muestran qué falta validar con personas reales.", researchItems: [
      { number: "01", title: "¿Qué está en juego?", body: "Comprobar si se entienden el importe expuesto y la posibilidad de pérdida antes de confirmar." }, { number: "02", title: "¿De dónde surge la confianza?", body: "Entender qué datos de mercado y estados de la operación ayudan a orientarse." }, { number: "03", title: "¿Cuándo estorba la interfaz?", body: "Observar si demasiadas señales, colores y acciones aumentan la carga cognitiva." },
    ],
    solutionLabel: "04 / Solución", solutionTitle: "Una plataforma para pensar antes de actuar.", solutionBody: "El prototipo reúne lectura del mercado, configuración de la operación y revisión del riesgo. Cada área tiene una función clara y destaca lo que afecta la decisión.", featureItems: [
      { number: "01", title: "Mercado en contexto", body: "Activo, precio, variación y gráfico comparten el mismo espacio, sin prometer resultados." }, { number: "02", title: "Operación por etapas", body: "Importe, plazo y dirección aparecen antes del resumen final para favorecer una revisión consciente." }, { number: "03", title: "Riesgo visible", body: "La exposición máxima se muestra junto a la confirmación, con lenguaje directo." },
    ],
    processLabel: "05 / Proceso", processTitle: "De la identidad a la experiencia.", processBody: "Partí de la marca original y construí un sistema visual para una interfaz densa: pocos colores, tipografía legible, componentes consistentes y estados de atención claros.", steps: [
      { number: "01", title: "Definir", body: "Enmarcar tarea, contexto y riesgo." }, { number: "02", title: "Estructurar", body: "Separar lectura, configuración y confirmación." }, { number: "03", title: "Prototipar", body: "Aplicar la identidad Ventrix al terminal." }, { number: "04", title: "Validar", body: "Probar comprensión del riesgo y flujo de revisión." },
    ],
    outcomeLabel: "06 / Próximos pasos", outcomeTitle: "La claridad es una hipótesis que hay que probar.", outcomeBody: "El resultado es un prototipo visual y una dirección de diseño. El siguiente paso es observar el flujo con personas, medir la comprensión del riesgo y ajustar la experiencia antes de lanzarla.", outcomePoints: ["Prueba de comprensión", "Revisión de accesibilidad", "Iteración de la confirmación"],
    endTitle: "Los productos complejos también pueden ser claros.", endBody: "Hablemos de cómo convertir decisiones difíciles en experiencias comprensibles.", endCta: "Hablemos", back: "Volver a proyectos",
  },
  zh: {
    nav: ["概览", "研究", "用户流程", "方案", "过程"], navLabel: "Ventrix 案例导航", topLabel: "返回 Ventrix 案例顶部",
    eyebrow: "产品设计 / 金融科技", hero: "交易需要", heroAccent: "清晰判断。", heroBody: "让市场背景、操作决定和风险在同一界面中清晰可见。", explore: "浏览案例",
    role: "我的职责", roleValue: "产品策略 · UX/UI", product: "产品", productValue: "桌面与移动交易平台", stage: "阶段", stageValue: "概念与原型",
    overviewLabel: "01 / 挑战", overviewTitle: "界面不应隐藏风险。", overviewBody: "Ventrix 是面向金融资产固定期限交易的概念平台。确认之前，用户需要理解市场、设置操作并认识到可能发生的损失。本项目探索如何在同一界面中呈现这些信息，避免注意力竞争。", overviewAside: "知情决策应与执行操作呈现在同一屏幕。", overviewCaption: "基于 Ventrix 品牌的视觉方向",
    researchLabel: "02 / 研究", researchTitle: "先提出问题，再绘制图表。", researchBody: "我整理了可通过访谈和理解度测试验证的假设。这些假设指导信息架构，也明确指出哪些内容仍需真实用户验证。", researchItems: [
      { number: "01", title: "风险有多大？", body: "确认前，用户是否理解投入金额及可能的损失。" }, { number: "02", title: "信心来自哪里？", body: "哪些市场信息与交易状态能帮助用户判断。" }, { number: "03", title: "界面何时造成干扰？", body: "过多提示、颜色与操作是否增加认知负担。" },
    ],
    solutionLabel: "04 / 方案", solutionTitle: "先理解，再行动。", solutionBody: "原型将市场阅读、交易设置和风险检查放在同一流程中。每个区域都有明确职责，并突出影响决策的信息。", featureItems: [
      { number: "01", title: "市场背景", body: "资产、价格、变化和图表集中呈现，不承诺任何结果。" }, { number: "02", title: "分步操作", body: "金额、期限和方向依次出现，最终确认前需再次检查。" }, { number: "03", title: "风险可见", body: "最大风险靠近确认操作，以直白语言呈现。" },
    ],
    processLabel: "05 / 过程", processTitle: "从品牌到体验。", processBody: "以原有品牌为起点，为信息密集的界面建立视觉系统：克制的色彩、清晰的文字、一致的组件和明确的注意状态。", steps: [
      { number: "01", title: "界定", body: "明确任务、情境与风险。" }, { number: "02", title: "组织", body: "区分阅读、设置与确认。" }, { number: "03", title: "原型", body: "将 Ventrix 品牌应用于交易界面。" }, { number: "04", title: "验证", body: "测试风险理解与复核流程。" },
    ],
    outcomeLabel: "06 / 下一步", outcomeTitle: "清晰度需要经过验证。", outcomeBody: "当前成果是视觉原型与平台设计方向。下一步是观察真实用户的操作，评估风险理解度，并在发布前调整决策流程。", outcomePoints: ["理解度测试", "无障碍审查", "确认流程迭代"],
    endTitle: "复杂产品也可以清晰易懂。", endBody: "一起讨论如何将艰难决策转化为易于理解的体验。", endCta: "联系我们", back: "返回项目",
  },
};

const presentation: Record<Locale, {
  flowLabel: string; flowTitle: string; flowBody: string; flowSteps: [string, string, string, string, string, string]; flowDescriptions: [string, string, string, string, string, string];
  decision: string; decisionBody: string; flowBranches: [string, string]; desktopCaption: string; desktopDetail: string; mobileEyebrow: string; mobileTitle: string; mobileBody: string;
  screenLabels: [string, string, string, string, string, string];
}> = {
  pt: {
    flowLabel: "03 / User flow", flowTitle: "Um caminho claro entre intenção e decisão.", flowBody: "O fluxo começa com a leitura do mercado e mantém uma pausa antes da confirmação. Nesse ponto, valor, duração, direção e perda máxima aparecem juntos para permitir revisão ou retorno sem fricção.",
    flowSteps: ["Visão geral", "Explorar ativos", "Configurar", "Revisar risco", "Acompanhar", "Consultar histórico"],
    flowDescriptions: ["Entender o panorama e o saldo.", "Comparar ativos e escolher um.", "Definir valor, prazo e direção.", "Conferir a exposição antes de confirmar.", "Ver estado e tempo restante.", "Revisitar resultados e decisões."],
    decision: "Ponto de decisão", decisionBody: "Se algo não estiver claro, a pessoa volta à configuração. A confirmação vem depois da leitura do risco, nunca antes.",
    flowBranches: ["Voltar e editar", "Confirmar operação"],
    desktopCaption: "Terminal / Revisão da operação", desktopDetail: "Risco explícito antes da confirmação.", mobileEyebrow: "A mesma lógica, outra escala", mobileTitle: "O essencial acompanha a decisão.", mobileBody: "No celular, o conteúdo se reorganiza em etapas. O gráfico, a configuração e a revisão ganham seu próprio momento, preservando o contexto sem comprimir o terminal desktop.",
    screenLabels: ["Mercado", "Configuração", "Revisão", "Em andamento", "Histórico", "Visão geral"],
  },
  en: {
    flowLabel: "03 / User flow", flowTitle: "A clear path from intent to decision.", flowBody: "The journey starts with market reading and adds a pause before confirmation. Amount, duration, direction and maximum loss appear together so the person can review or go back easily.",
    flowSteps: ["Overview", "Explore assets", "Set up", "Review risk", "Track", "See history"],
    flowDescriptions: ["Understand the balance and context.", "Compare and select an asset.", "Choose amount, term and direction.", "Check exposure before confirming.", "See status and time remaining.", "Review outcomes and decisions."],
    decision: "Decision point", decisionBody: "When something is unclear, the person returns to setup. Confirmation follows risk review, never precedes it.",
    flowBranches: ["Go back and edit", "Confirm trade"],
    desktopCaption: "Terminal / Trade review", desktopDetail: "Risk made explicit before confirmation.", mobileEyebrow: "Same logic, different scale", mobileTitle: "The essentials follow the decision.", mobileBody: "On mobile, content becomes a sequence. The chart, setup and review each get their own moment while keeping context intact.",
    screenLabels: ["Market", "Setup", "Review", "In progress", "History", "Overview"],
  },
  es: {
    flowLabel: "03 / Flujo de usuario", flowTitle: "Un camino claro entre intención y decisión.", flowBody: "El recorrido comienza con la lectura del mercado y añade una pausa antes de confirmar. Importe, duración, dirección y pérdida máxima aparecen juntos para facilitar la revisión.",
    flowSteps: ["Resumen", "Explorar activos", "Configurar", "Revisar riesgo", "Seguir", "Ver historial"],
    flowDescriptions: ["Comprender el saldo y el contexto.", "Comparar y elegir un activo.", "Definir importe, plazo y dirección.", "Ver la exposición antes de confirmar.", "Consultar estado y tiempo restante.", "Revisar resultados y decisiones."],
    decision: "Punto de decisión", decisionBody: "Si algo no está claro, se vuelve a la configuración. La confirmación viene después de revisar el riesgo.",
    flowBranches: ["Volver y editar", "Confirmar operación"],
    desktopCaption: "Terminal / Revisión de operación", desktopDetail: "Riesgo explícito antes de confirmar.", mobileEyebrow: "Misma lógica, otra escala", mobileTitle: "Lo esencial acompaña la decisión.", mobileBody: "En móvil, el contenido se organiza en etapas. Gráfico, configuración y revisión tienen su propio momento sin perder el contexto.",
    screenLabels: ["Mercado", "Configuración", "Revisión", "En curso", "Historial", "Resumen"],
  },
  zh: {
    flowLabel: "03 / 用户流程", flowTitle: "从意图到决策，路径清晰可见。", flowBody: "流程从了解市场开始，并在确认前设置复核环节。金额、期限、方向与最大可能损失集中呈现，方便用户检查或返回修改。",
    flowSteps: ["概览", "浏览资产", "设置交易", "复核风险", "跟踪状态", "查看历史"],
    flowDescriptions: ["了解余额与市场背景。", "比较并选择资产。", "设定金额、期限和方向。", "确认前核对风险。", "查看状态与剩余时间。", "回顾结果与决策。"],
    decision: "关键决策点", decisionBody: "如有疑问，可以返回设置。风险复核始终先于确认。",
    flowBranches: ["返回修改", "确认交易"],
    desktopCaption: "终端 / 交易复核", desktopDetail: "确认前明确呈现风险。", mobileEyebrow: "相同逻辑，不同尺寸", mobileTitle: "重要信息伴随每次决策。", mobileBody: "移动端将内容拆分为连续步骤，让图表、设置和复核各有清晰空间，同时保留必要背景。",
    screenLabels: ["市场", "设置", "复核", "进行中", "历史", "概览"],
  },
};

function VentrixFlowChart({ p }: { p: (typeof presentation)[Locale] }) {
  return <div className="vf-chart" aria-label={p.flowTitle}>
    <ol className="vf-spine">
      {p.flowSteps.slice(0, 4).map((step, i) => <li className={`vf-stage${i === 3 ? " is-key" : ""}`} key={step}>
        <span className="vf-number">{String(i + 1).padStart(2, "0")}</span>
        <strong>{step}</strong>
        <small>{p.flowDescriptions[i]}</small>
      </li>)}
    </ol>
    <div className="vf-branches" aria-label={p.decision}>
      <div className="vf-branch is-return"><span>{p.flowBranches[0]}</span><small>{p.flowSteps[2]}</small></div>
      <div className="vf-branch is-confirm"><span>{p.flowBranches[1]}</span><small>{p.flowSteps[4]}</small></div>
    </div>
    <ol className="vf-outcomes" start={5}>
      {p.flowSteps.slice(4).map((step, i) => <li className="vf-stage" key={step}>
        <span className="vf-number">{String(i + 5).padStart(2, "0")}</span>
        <strong>{step}</strong>
        <small>{p.flowDescriptions[i + 4]}</small>
      </li>)}
    </ol>
    <p className="vf-note">{p.decisionBody}</p>
  </div>;
}

export default function VentrixCase() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const t = copy[locale];
  const p = presentation[locale];
  const portfolioCopy = translations[locale];

  useCaseScrollReveal(".ventrix-case", ".ventrix-index,.ventrix-overview-copy,.ventrix-overview-photo,.ventrix-research-head,.ventrix-research-card,.ventrix-flow-head,.vf-stage,.vf-branch,.vf-note,.ventrix-solution-head,.vx-showcase,.vx-screen-card,.vx-mobile-showcase,.ventrix-feature,.ventrix-process-head,.ventrix-step,.ventrix-outcome-copy,.ventrix-outcome-list,.case-evidence__intro,.case-evidence__decisions,.case-evidence__plan,.ventrix-footer-main");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("portfolio-language");
      if (languageOptions.some((item) => item.code === stored)) {
        const timeout = window.setTimeout(() => setLocale(stored as Locale), 0);
        return () => window.clearTimeout(timeout);
      }
    } catch { /* Use Portuguese when storage is unavailable. */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : locale === "zh" ? "zh-CN" : locale;
    document.title = `Ventrix — ${locale === "pt" ? "Estudo de caso" : locale === "en" ? "Case study" : locale === "es" ? "Caso de estudio" : "设计案例"} | Nicolas Querci`;
    try { localStorage.setItem("portfolio-language", locale); } catch { /* Keep the active language for this visit. */ }
  }, [locale]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: "-20% 0px -60% 0px" });
    ["top", ...sections].forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return <main className={`ventrix-case locale-${locale}`}>
    <header className="site-header site-header-expanded ventrix-site-header" aria-label={portfolioCopy.ui.header}>
      <a href="/" className="site-logo" aria-label={portfolioCopy.ui.home}><img src="/logo.png" alt="" width="30" height="30" /></a>
      <HeaderNavigation label={portfolioCopy.ui.navigation} openLabel={portfolioCopy.ui.openMenu} closeLabel={portfolioCopy.ui.closeMenu} onOpen={() => setLanguageOpen(false)}>{portfolioLinks.map((link) => <a key={link.id} href={`/#${link.id}`} className={link.id === "projetos" ? "is-active" : undefined} aria-current={link.id === "projetos" ? "page" : undefined}>{portfolioCopy.nav[link.key]}</a>)}</HeaderNavigation>
      <div className="language-selector"><button className="language-button" type="button" aria-label={portfolioCopy.ui.selectLanguage} aria-expanded={languageOpen} aria-controls="ventrix-language-dropdown" onClick={() => setLanguageOpen((open) => !open)}><span aria-hidden="true" className="language-icon" /></button><div id="ventrix-language-dropdown" className={`language-dropdown${languageOpen ? " is-open" : ""}`} aria-hidden={!languageOpen} inert={!languageOpen}>{languageOptions.map((item) => <button key={item.code} type="button" lang={item.lang} aria-current={locale === item.code ? "true" : undefined} onClick={() => { setLocale(item.code); setLanguageOpen(false); }}>{item.label}</button>)}</div></div>
    </header>
    <div className="ventrix-project-nav"><div className="ventrix-project-nav-inner"><a href="#top" aria-label={t.topLabel}><img src="/ventrix-symbol.svg" alt="" /></a><CaseMobileNavigation label={t.navLabel} openLabel={portfolioCopy.ui.openMenu} closeLabel={portfolioCopy.ui.closeMenu} items={sections.map((id, i) => ({ id, label: t.nav[i] }))} activeSection={activeSection} onOpen={() => setLanguageOpen(false)} /></div></div>

    <section id="top" className="ventrix-hero"><div className="ventrix-container ventrix-hero-inner"><div className="ventrix-hero-copy"><h1>{t.hero}<br /><em>{t.heroAccent}</em></h1><p>{t.heroBody}</p><a className="ventrix-cta" href="#overview">{t.explore}</a></div><div className="ventrix-hero-visual"><img className="vx-generated-hero" src="/ventrix-mockup-hero-clean.png" alt="Terminal desktop e aplicativo mobile Ventrix em mockup de estúdio" fetchPriority="high" /></div></div></section>
    <div className="ventrix-meta"><div className="ventrix-container"><div><small>{t.role}</small><strong>{t.roleValue}</strong></div><div><small>{t.product}</small><strong>{t.productValue}</strong></div><div><small>{t.stage}</small><strong>{t.stageValue}</strong></div></div></div>

    <section id="overview" className="ventrix-section ventrix-overview"><div className="ventrix-container"><div className="ventrix-index"><span>{t.overviewLabel}</span><img src="/ventrix-symbol.svg" alt="" /></div><div className="ventrix-overview-grid"><div className="ventrix-overview-copy"><h2>{t.overviewTitle}</h2><p>{t.overviewBody}</p><blockquote>{t.overviewAside}</blockquote></div><figure className="ventrix-overview-photo"><img src="/ventrix-trader.png" alt="" loading="lazy" /></figure></div></div></section>

    <section id="research" className="ventrix-section ventrix-research"><div className="ventrix-container"><div className="ventrix-index"><span>{t.researchLabel}</span><img src="/ventrix-symbol.svg" alt="" /></div><div className="ventrix-research-head"><h2>{t.researchTitle}</h2><p>{t.researchBody}</p></div><div className="ventrix-research-grid">{t.researchItems.map((item) => <article key={item.number} className="ventrix-research-card"><span>{item.number} / 03</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div></section>

    <section id="flow" className="ventrix-section ventrix-flow"><div className="ventrix-container"><div className="ventrix-index"><span>{p.flowLabel}</span><img src="/ventrix-symbol.svg" alt="" /></div><div className="ventrix-flow-head"><h2>{p.flowTitle}</h2><p>{p.flowBody}</p></div><VentrixFlowChart p={p} /></div></section>

    <section id="solution" className="ventrix-section ventrix-solution"><div className="ventrix-container">
      <div className="ventrix-index"><span>{t.solutionLabel}</span><img src="/ventrix-symbol.svg" alt="" /></div>
      <div className="ventrix-solution-head"><h2>{t.solutionTitle}</h2><p>{t.solutionBody}</p></div>
      <figure className="vx-showcase"><img className="vx-editorial-image" src="/ventrix/desktop-review.png" alt="Tela de revisão de risco da Ventrix" loading="lazy" /><figcaption className="vx-showcase-caption"><strong>{p.desktopCaption}</strong><span>{p.desktopDetail}</span></figcaption></figure>
      <div className="vx-screen-grid">{(["market", "setup", "review", "live", "history"] as const).map((screen, i) => <figure className="vx-screen-card" key={screen}><figcaption><span>{String(i + 1).padStart(2, "0")}</span>{p.screenLabels[i]}</figcaption><img className="vx-screengrab" src={`/ventrix/desktop-${screen}.png`} alt={`Interface desktop Ventrix — ${p.screenLabels[i]}`} loading="lazy" /></figure>)}</div>
      <div className="vx-mobile-showcase"><div className="vx-mobile-intro"><span>{p.mobileEyebrow}</span><h3>{p.mobileTitle}</h3><p>{p.mobileBody}</p></div><div className="vx-phone-trio" aria-label={p.mobileTitle}>{(["market", "setup", "review"] as const).map((screen, i) => <div className="vx-phone" key={screen}><img src={`/ventrix/mobile-${screen}.png`} alt={`Ventrix mobile — ${p.screenLabels[i]}`} loading="lazy" /></div>)}</div></div>
      <div className="vx-mobile-screen-strip">{(["overview", "market", "setup", "review", "live", "history"] as const).map((screen, i) => <figure key={screen}><img src={`/ventrix/mobile-${screen}.png`} alt={`Interface mobile Ventrix — ${p.screenLabels[[5,0,1,2,3,4][i]]}`} loading="lazy" /><figcaption>{p.screenLabels[[5,0,1,2,3,4][i]]}</figcaption></figure>)}</div>
      <div className="ventrix-feature-grid">{t.featureItems.map((item) => <article key={item.number} className="ventrix-feature"><span>{item.number}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </div></section>

    <section id="process" className="ventrix-section ventrix-process"><div className="ventrix-container"><div className="ventrix-index"><span>{t.processLabel}</span><img src="/ventrix-symbol.svg" alt="" /></div><div className="ventrix-process-head"><h2>{t.processTitle}</h2><p>{t.processBody}</p></div><div className="ventrix-process-list">{t.steps.map((step) => <article key={step.number} className="ventrix-step"><span>{step.number}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div></div></section>

    <section className="ventrix-section ventrix-outcome"><div className="ventrix-container"><div className="ventrix-index"><span>{t.outcomeLabel}</span><img src="/ventrix-symbol.svg" alt="" /></div><div className="ventrix-outcome-grid"><div className="ventrix-outcome-copy"><h2>{t.outcomeTitle}</h2><p>{t.outcomeBody}</p></div><ul className="ventrix-outcome-list">{t.outcomePoints.map((point, i) => <li key={point}><span>0{i + 1}</span>{point}</li>)}</ul></div></div></section>

    <CaseEvidence caseId="ventrix" locale={locale} />
    <footer className="ventrix-footer"><div className="ventrix-container"><div className="ventrix-footer-main"><img src="/ventrix-symbol.svg" alt="" /><h2>{t.endTitle}</h2><p>{t.endBody}</p><a href="/#contato">{t.endCta}</a></div><div className="ventrix-footer-bottom"><span>NICOLAS QUERCI / 2026</span><a href="/#projetos">{t.back} <span aria-hidden="true">↑</span></a></div></div></footer>
  </main>;
}
