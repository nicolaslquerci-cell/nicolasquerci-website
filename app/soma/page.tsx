"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- Vinext needs document navigation back to homepage sections. */

import { useEffect, useRef, useState } from "react";
import { languageOptions, translations, type Locale } from "../i18n";
import { HeaderNavigation } from "../HeaderNavigation";
import { CaseEvidence } from "../CaseEvidence";
import { useCaseScrollReveal } from "../useCaseScrollReveal";
import "../caseScrollReveal.css";
import "./soma.css";

type CaseCopy = {
  back: string; nav: [string, string, string, string]; contact: string; eyebrow: string;
  navLabel: string; languageLabel: string; scrollLabel: string; sticker: string; sampleLabel: string; deliverablesLabel: string;
  hero: [string, string]; heroScript: string; heroLead: string; explore: string;
  meta: [string, string, string]; metaValue: [string, string, string];
  overviewLabel: string; overviewTitle: string; overviewBody: string; challengeLabel: string;
  challengeTitle: string; challengeBody: string; researchLabel: string; researchTitle: string;
  researchBody: string; participants: string; participantsDetail: string; findings: [string, string, string];
  insightLabel: string; insightTitle: string; insightBody: string;
  decisions: { number: string; finding: string; response: string; tag: string }[];
  solutionLabel: string; solutionTitle: string; solutionBody: string;
  features: { number: string; title: string; body: string; caption: string; alt: string }[];
  processLabel: string; processTitle: string; processSteps: { number: string; title: string; body: string }[];
  outcomeLabel: string; outcomeTitle: string; outcomeBody: string;
  outcomes: [string, string, string]; nextLabel: string; nextTitle: string; nextBody: string;
  endEyebrow: string; endTitle: string; endScript: string; endBody: string; endCta: string;
};

const copy: Record<Locale, CaseCopy> = {
  pt: {
    back: "Voltar ao portfólio", nav: ["Visão geral", "Pesquisa", "Solução", "Processo"], contact: "Contato",
    navLabel: "Navegação do case", languageLabel: "Selecionar idioma", scrollLabel: "ROLAR ↓", sticker: "SOMA + VOCÊ", sampleLabel: "AMOSTRA / PESQUISA", deliverablesLabel: "ENTREGÁVEIS / SOMA",
    eyebrow: "Estudo de caso · Product Design · 2026", hero: ["Finanças a dois,", "sem a complexidade"], heroScript: "de sempre.",
    heroLead: "Soma transforma conversas difíceis sobre dinheiro em uma experiência compartilhada, clara e mais leve para casais.", explore: "Explorar o case",
    meta: ["Meu papel", "Escopo", "Formato"], metaValue: ["UX Research · UX/UI Design", "Da descoberta ao protótipo", "Aplicativo mobile · Conceito"],
    overviewLabel: "01 / O projeto", overviewTitle: "O dinheiro é compartilhado. A clareza também deveria ser.",
    overviewBody: "Organizar despesas em casal frequentemente significa alternar entre planilhas, mensagens e lembranças imprecisas. O desafio da Soma foi desenhar um lugar único para acompanhar gastos, combinar divisões e planejar objetivos conjuntos sem apagar a autonomia de cada pessoa.",
    challengeLabel: "A pergunta de design", challengeTitle: "Como ajudar duas pessoas a tomar decisões financeiras juntas, com menos atrito e mais transparência?",
    challengeBody: "A resposta precisava ir além de registrar valores: deveria tornar acordos visíveis, reduzir o trabalho manual e evitar que pequenas dúvidas virassem grandes conversas.",
    researchLabel: "02 / Evidência", researchTitle: "Antes de desenhar telas, fui entender a relação com o dinheiro.",
    researchBody: "O material do projeto apresenta 127 respostas quantitativas e uma análise qualitativa sobre finanças em casal. Como recrutamento, período e roteiro da coleta não estão documentados neste case, os números orientam hipóteses de design; não demonstram a eficácia do protótipo.",
    participants: "participantes", participantsDetail: "responderam à pesquisa quantitativa do estudo", findings: ["sentem dificuldade ou desalinhamento ao organizar as finanças a dois", "ainda usam planilhas ou anotações físicas para o controle básico", "gostariam de um aplicativo móvel dedicado para casais"],
    insightLabel: "Da pesquisa à decisão", insightTitle: "O insight só vale quando muda o produto.",
    insightBody: "Agrupei as fricções mais recorrentes em decisões de produto. Cada resposta da interface tem uma razão de existir.",
    decisions: [
      { number: "01", finding: "Falta de visibilidade sobre o todo", response: "Um painel conjunto destaca saldo, gastos do mês e a participação de cada pessoa.", tag: "CLAREZA" },
      { number: "02", finding: "Divisão percebida como injusta", response: "A divisão pode considerar proporções diferentes, deixando o acordo explícito antes de cobrar.", tag: "ACORDO" },
      { number: "03", finding: "Registro manual fácil de esquecer", response: "O assistente por mensagem simplifica o lançamento e confirma como a despesa será dividida.", tag: "FLUIDEZ" },
    ],
    solutionLabel: "03 / A experiência", solutionTitle: "Uma visão compartilhada. Decisões mais simples.",
    solutionBody: "A solução conecta visão geral, registro de despesas e acompanhamento contínuo. A interface privilegia o que o casal precisa entender agora, sem esconder o detalhe quando ele importa.",
    features: [
      { number: "01 / VISÃO GERAL", title: "O panorama do casal em uma tela.", body: "Saldo disponível, total gasto e divisão do mês aparecem juntos. O objetivo é diminuir perguntas do tipo “quanto já gastamos?” e facilitar decisões antes do fim do mês.", caption: "Painel conjunto", alt: "Visualização da tela inicial do Soma em um celular" },
      { number: "02 / REGISTRO", title: "Registrar sem interromper a rotina.", body: "No conceito do assistente, uma mensagem curta vira uma despesa identificada, categorizada e compartilhada. A confirmação mantém o usuário no controle do lançamento.", caption: "Assistente de despesas", alt: "Conversa com o assistente Soma sobre uma despesa em um celular" },
      { number: "03 / ACOMPANHAMENTO", title: "Informação que chega na hora certa.", body: "Alertas tornam novos gastos, metas e compromissos visíveis para os dois. A intenção é reduzir surpresas e apoiar conversas mais tranquilas sobre o orçamento.", caption: "Notificações e metas", alt: "Notificações do Soma na tela de bloqueio de um celular" },
    ],
    processLabel: "04 / Como cheguei lá", processTitle: "Um processo guiado por perguntas, não por telas.",
    processSteps: [
      { number: "01", title: "Descobrir", body: "Investigar hábitos, dores e acordos financeiros entre casais." },
      { number: "02", title: "Sintetizar", body: "Traduzir evidências em oportunidades e prioridades de produto." },
      { number: "03", title: "Estruturar", body: "Organizar fluxos, arquitetura e wireframes antes do acabamento visual." },
      { number: "04", title: "Prototipar", body: "Materializar jornadas e interfaces para validar hipóteses." },
    ],
    outcomeLabel: "05 / Entrega e aprendizado", outcomeTitle: "O resultado é uma direção de produto pronta para ser testada.",
    outcomeBody: "A Soma é apresentada como estudo de caso conceitual. O trabalho consolida pesquisa, mapeamento de problemas, fluxos e protótipos de interface. Não há métricas de uso em produção; o próximo passo seria testar as jornadas com casais e acompanhar compreensão, confiança e frequência de registro.",
    outcomes: ["Pesquisa traduzida em prioridades", "Jornadas e fluxos de uso definidos", "Protótipo visual do produto"],
    nextLabel: "Próximo passo", nextTitle: "Validar antes de escalar.", nextBody: "Conduzir testes de usabilidade com casais para observar se a divisão é compreendida, se o registro cabe na rotina e se as notificações apoiam sem gerar ruído.",
    endEyebrow: "Fim do case · Soma", endTitle: "Gostou da forma como penso", endScript: "e desenho?", endBody: "Vamos conversar sobre o seu produto e as decisões que podem torná-lo mais claro para as pessoas.", endCta: "Vamos conversar",
  },
  en: {
    back: "Back to portfolio", nav: ["Overview", "Research", "Solution", "Process"], contact: "Contact",
    navLabel: "Case navigation", languageLabel: "Select language", scrollLabel: "SCROLL ↓", sticker: "SOMA + YOU", sampleLabel: "SAMPLE / SURVEY", deliverablesLabel: "DELIVERABLES / SOMA",
    eyebrow: "Case study · Product Design · 2026", hero: ["Money for two,", "without the usual"], heroScript: "complexity.",
    heroLead: "Soma turns difficult conversations about money into a shared, clear and lighter experience for couples.", explore: "Explore the case",
    meta: ["My role", "Scope", "Format"], metaValue: ["UX Research · UX/UI Design", "Discovery to prototype", "Mobile app · Concept"],
    overviewLabel: "01 / The project", overviewTitle: "Money is shared. Clarity should be too.",
    overviewBody: "Managing finances as a couple often means switching between spreadsheets, messages and fuzzy memories. Soma set out to create one place to track spending, agree on splits and plan shared goals while preserving each person's autonomy.",
    challengeLabel: "The design question", challengeTitle: "How might two people make financial decisions together with less friction and more transparency?",
    challengeBody: "The answer had to go beyond logging amounts: it needed to make agreements visible, reduce manual work and keep small doubts from becoming big conversations.",
    researchLabel: "02 / Evidence", researchTitle: "Before drawing screens, I explored how couples handle money.",
    researchBody: "The project materials present 127 survey responses and qualitative analysis of couples' financial routines. Recruitment, timing and the study script are not documented in this case, so the figures inform design hypotheses rather than prove the prototype works.",
    participants: "participants", participantsDetail: "answered the study's quantitative survey", findings: ["find it difficult to organize finances together", "still rely on spreadsheets or paper notes", "would like a dedicated mobile app for couples"],
    insightLabel: "From research to decisions", insightTitle: "An insight matters when it changes the product.",
    insightBody: "I translated the most common friction points into product decisions. Every interface response has a reason behind it.",
    decisions: [
      { number: "01", finding: "No clear shared picture", response: "A joint dashboard brings balance, monthly spending and each partner's share together.", tag: "CLARITY" },
      { number: "02", finding: "Splits can feel unfair", response: "Different proportions make the agreement explicit before money is requested.", tag: "AGREEMENT" },
      { number: "03", finding: "Manual entries are easy to forget", response: "A messaging assistant simplifies logging and confirms how an expense will be split.", tag: "EASE" },
    ],
    solutionLabel: "03 / The experience", solutionTitle: "One shared view. Simpler decisions.",
    solutionBody: "The concept connects an overview, expense logging and ongoing updates. The interface prioritizes what the couple needs to understand now, with details when they matter.",
    features: [
      { number: "01 / OVERVIEW", title: "The couple's finances at a glance.", body: "Available balance, total spending and the monthly split appear together to support decisions before the end of the month.", caption: "Shared dashboard", alt: "Soma home dashboard on a phone" },
      { number: "02 / LOGGING", title: "Log expenses without breaking the flow.", body: "In the assistant concept, a short message becomes a categorized, shared expense. A confirmation keeps the person in control.", caption: "Expense assistant", alt: "Conversation with Soma's expense assistant on a phone" },
      { number: "03 / UPDATES", title: "Information at the right moment.", body: "Alerts make new expenses, goals and commitments visible to both partners, reducing surprises and supporting calmer planning.", caption: "Alerts and goals", alt: "Soma alerts on a phone lock screen" },
    ],
    processLabel: "04 / How I got there", processTitle: "A process led by questions, not screens.",
    processSteps: [
      { number: "01", title: "Discover", body: "Explore couples' habits, pain points and agreements." },
      { number: "02", title: "Synthesize", body: "Turn evidence into product opportunities and priorities." },
      { number: "03", title: "Structure", body: "Map flows, architecture and wireframes before visual polish." },
      { number: "04", title: "Prototype", body: "Build journeys and interfaces to test assumptions." },
    ],
    outcomeLabel: "05 / Delivery and learning", outcomeTitle: "The outcome is a product direction ready to test.",
    outcomeBody: "Soma is a conceptual case study combining research, problem mapping, user flows and interface prototypes. There are no live product metrics; the next step is to test journeys with couples and measure comprehension, trust and logging frequency.",
    outcomes: ["Research turned into priorities", "User journeys and flows defined", "Visual product prototype"],
    nextLabel: "Next step", nextTitle: "Validate before scaling.", nextBody: "Run usability tests with couples to see whether the split makes sense, logging fits daily life and alerts help without adding noise.",
    endEyebrow: "End of case · Soma", endTitle: "Like how I think", endScript: "and design?", endBody: "Let's talk about your product and the decisions that can make it clearer for people.", endCta: "Let's talk",
  },
  es: {
    back: "Volver al portafolio", nav: ["Resumen", "Investigación", "Solución", "Proceso"], contact: "Contacto",
    navLabel: "Navegación del caso", languageLabel: "Seleccionar idioma", scrollLabel: "DESLIZAR ↓", sticker: "SOMA + TÚ", sampleLabel: "MUESTRA / ENCUESTA", deliverablesLabel: "ENTREGABLES / SOMA",
    eyebrow: "Caso de estudio · Diseño de producto · 2026", hero: ["Finanzas en pareja,", "sin la complejidad"], heroScript: "de siempre.",
    heroLead: "Soma transforma las conversaciones difíciles sobre dinero en una experiencia compartida, clara y más ligera para las parejas.", explore: "Explorar el caso",
    meta: ["Mi rol", "Alcance", "Formato"], metaValue: ["Investigación UX · Diseño UX/UI", "Del descubrimiento al prototipo", "Aplicación móvil · Concepto"],
    overviewLabel: "01 / El proyecto", overviewTitle: "El dinero se comparte. La claridad también debería.",
    overviewBody: "Organizar las finanzas en pareja suele implicar alternar entre hojas de cálculo, mensajes y recuerdos imprecisos. Soma propone un solo lugar para seguir los gastos, acordar divisiones y planificar metas sin perder la autonomía de cada persona.",
    challengeLabel: "La pregunta de diseño", challengeTitle: "¿Cómo ayudar a dos personas a decidir juntas con menos fricción y más transparencia?",
    challengeBody: "La respuesta debía ir más allá de registrar importes: hacer visibles los acuerdos, reducir el trabajo manual y evitar que pequeñas dudas se convirtieran en grandes discusiones.",
    researchLabel: "02 / Evidencia", researchTitle: "Antes de diseñar pantallas, investigué la relación con el dinero.",
    researchBody: "El material del proyecto presenta 127 respuestas cuantitativas y un análisis cualitativo. El reclutamiento, las fechas y el guion no están documentados en este caso; las cifras orientan hipótesis de diseño, no prueban la eficacia del prototipo.",
    participants: "participantes", participantsDetail: "respondieron la encuesta cuantitativa del estudio", findings: ["tienen dificultades para organizar las finanzas en pareja", "aún usan hojas de cálculo o notas en papel", "querrían una aplicación móvil dedicada a parejas"],
    insightLabel: "De la investigación a la decisión", insightTitle: "Un hallazgo importa cuando cambia el producto.",
    insightBody: "Convertí las fricciones recurrentes en decisiones de producto. Cada respuesta de la interfaz tiene una razón.",
    decisions: [
      { number: "01", finding: "Falta de visión compartida", response: "Un panel conjunto reúne saldo, gastos mensuales y aportación de cada persona.", tag: "CLARIDAD" },
      { number: "02", finding: "Divisiones percibidas como injustas", response: "Las proporciones flexibles hacen explícito el acuerdo antes de solicitar dinero.", tag: "ACUERDO" },
      { number: "03", finding: "El registro manual se olvida", response: "Un asistente por mensajes simplifica el registro y confirma cómo se divide cada gasto.", tag: "FLUIDEZ" },
    ],
    solutionLabel: "03 / La experiencia", solutionTitle: "Una visión compartida. Decisiones más sencillas.",
    solutionBody: "La propuesta conecta resumen, registro de gastos y seguimiento continuo. La interfaz prioriza lo que la pareja necesita comprender ahora, sin ocultar los detalles importantes.",
    features: [
      { number: "01 / RESUMEN", title: "Las finanzas de la pareja de un vistazo.", body: "Saldo disponible, gasto total y división del mes aparecen juntos para facilitar decisiones antes de fin de mes.", caption: "Panel compartido", alt: "Panel inicial de Soma en un teléfono" },
      { number: "02 / REGISTRO", title: "Registrar sin interrumpir la rutina.", body: "En el concepto del asistente, un mensaje breve se convierte en un gasto compartido y categorizado. La confirmación mantiene el control.", caption: "Asistente de gastos", alt: "Conversación con el asistente de Soma en un teléfono" },
      { number: "03 / SEGUIMIENTO", title: "Información en el momento adecuado.", body: "Las alertas hacen visibles los nuevos gastos, metas y compromisos para ambos, reduciendo sorpresas.", caption: "Alertas y metas", alt: "Alertas de Soma en la pantalla de un teléfono" },
    ],
    processLabel: "04 / Cómo llegué ahí", processTitle: "Un proceso guiado por preguntas, no por pantallas.",
    processSteps: [
      { number: "01", title: "Descubrir", body: "Investigar hábitos, problemas y acuerdos financieros." },
      { number: "02", title: "Sintetizar", body: "Convertir evidencias en oportunidades y prioridades." },
      { number: "03", title: "Estructurar", body: "Organizar flujos, arquitectura y wireframes." },
      { number: "04", title: "Prototipar", body: "Crear recorridos e interfaces para validar hipótesis." },
    ],
    outcomeLabel: "05 / Entrega y aprendizaje", outcomeTitle: "El resultado es una dirección de producto lista para probar.",
    outcomeBody: "Soma es un caso conceptual que reúne investigación, mapeo de problemas, flujos y prototipos. No hay métricas de uso en producción; el siguiente paso sería probar los recorridos con parejas y medir comprensión, confianza y frecuencia de registro.",
    outcomes: ["Investigación convertida en prioridades", "Recorridos y flujos definidos", "Prototipo visual del producto"],
    nextLabel: "Siguiente paso", nextTitle: "Validar antes de escalar.", nextBody: "Realizar pruebas de usabilidad con parejas para ver si comprenden la división, si el registro encaja en su rutina y si las alertas ayudan sin añadir ruido.",
    endEyebrow: "Fin del caso · Soma", endTitle: "¿Te gusta cómo pienso", endScript: "y diseño?", endBody: "Hablemos de tu producto y de las decisiones que pueden hacerlo más claro para las personas.", endCta: "Hablemos",
  },
  zh: {
    back: "返回作品集", nav: ["项目概览", "用户研究", "设计方案", "设计过程"], contact: "联系我",
    navLabel: "案例导航", languageLabel: "选择语言", scrollLabel: "向下滚动 ↓", sticker: "SOMA + 你", sampleLabel: "样本 / 问卷", deliverablesLabel: "交付内容 / SOMA",
    eyebrow: "设计案例 · 产品设计 · 2026", hero: ["两个人的财务，", "告别繁琐的"], heroScript: "管理方式。",
    heroLead: "Soma 将伴侣之间复杂的金钱沟通，变成清晰、轻松的共同体验。", explore: "浏览案例",
    meta: ["我的职责", "项目范围", "项目形式"], metaValue: ["用户研究 · UX/UI 设计", "从发现问题到原型", "移动应用 · 概念项目"],
    overviewLabel: "01 / 项目介绍", overviewTitle: "财务可以共享，信息也应该透明。",
    overviewBody: "伴侣管理共同开支时，常常需要在表格、消息和模糊的记忆之间切换。Soma 希望提供一个统一的空间，让双方查看支出、商定分摊方式、规划共同目标，同时保留各自的自主权。",
    challengeLabel: "设计问题", challengeTitle: "如何帮助两个人以更少的摩擦、更高的透明度共同做财务决定？",
    challengeBody: "设计不能只记录金额，还需要让约定清晰可见，减少手工操作，避免小疑问变成大争执。",
    researchLabel: "02 / 研究依据", researchTitle: "在画界面之前，先理解伴侣如何谈钱。",
    researchBody: "项目资料呈现了 127 份问卷回复和对伴侣财务习惯的定性分析。此案例未记录招募方式、研究时间和访谈提纲，因此这些数据用于指导设计假设，不能证明原型的成效。",
    participants: "名参与者", participantsDetail: "回答了案例中的定量问卷", findings: ["认为共同管理财务存在困难或分歧", "仍使用表格或纸质记录管理开支", "希望使用专为伴侣设计的移动应用"],
    insightLabel: "从研究到决策", insightTitle: "只有改变产品的洞察，才真正有价值。",
    insightBody: "我把反复出现的痛点转化为产品决策，让每个界面方案都有依据。",
    decisions: [
      { number: "01", finding: "缺少共同的财务视图", response: "共同看板集中展示余额、月度支出与双方分摊情况。", tag: "清晰" },
      { number: "02", finding: "分摊方式可能不公平", response: "支持不同分摊比例，让双方在付款前就能明确约定。", tag: "共识" },
      { number: "03", finding: "手工记录容易遗漏", response: "消息助手简化录入，并确认每笔开支的分摊方式。", tag: "轻松" },
    ],
    solutionLabel: "03 / 产品体验", solutionTitle: "共享一张财务图景，让决定更简单。",
    solutionBody: "方案连接整体概览、开支记录与持续提醒。界面优先呈现双方当下需要了解的信息，同时保留必要的细节。",
    features: [
      { number: "01 / 概览", title: "一屏看清共同财务。", body: "可用余额、总支出和月度分摊放在一起，帮助伴侣提前做决定。", caption: "共同看板", alt: "手机上的 Soma 首页" },
      { number: "02 / 记录", title: "让记录自然融入日常。", body: "在助手概念中，简短消息即可转为分类清晰的共同开支，并由用户确认。", caption: "开支助手", alt: "手机上的 Soma 助手对话" },
      { number: "03 / 提醒", title: "在合适的时刻提供信息。", body: "提醒让双方及时了解新开支、目标与待办事项，减少意外。", caption: "提醒与目标", alt: "手机锁屏上的 Soma 提醒" },
    ],
    processLabel: "04 / 设计过程", processTitle: "从问题出发，而不是从界面出发。",
    processSteps: [
      { number: "01", title: "发现", body: "研究伴侣的习惯、痛点与财务约定。" },
      { number: "02", title: "归纳", body: "将证据转化为产品机会和优先级。" },
      { number: "03", title: "构建", body: "在视觉设计前梳理流程、架构与线框图。" },
      { number: "04", title: "原型", body: "制作用户旅程和界面以验证假设。" },
    ],
    outcomeLabel: "05 / 交付与反思", outcomeTitle: "交付的是一条值得验证的产品方向。",
    outcomeBody: "Soma 是概念设计案例，整合了研究、问题梳理、用户流程与界面原型。项目没有上线后的使用指标；下一步应与伴侣进行测试，观察理解程度、信任感和记录频率。",
    outcomes: ["将研究转化为优先级", "明确用户旅程与流程", "完成产品视觉原型"],
    nextLabel: "下一步", nextTitle: "先验证，再扩展。", nextBody: "与伴侣开展可用性测试，观察分摊规则是否易懂、记录是否符合日常习惯，以及提醒是否真正有帮助。",
    endEyebrow: "案例结束 · Soma", endTitle: "喜欢我的思考", endScript: "与设计方式吗？", endBody: "欢迎聊聊你的产品，以及如何让它对用户更清晰。", endCta: "联系我",
  },
};

const sections = ["overview", "research", "solution", "process"] as const;
const portfolioLinks = [
  { id: "projetos", key: "projects" },
  { id: "sobre-mim", key: "about" },
  { id: "serviços", key: "services" },
  { id: "contato", key: "contact" },
] as const;

function AnimatedCount({ value, active }: { value: number; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let start: number | null = null;
    const animate = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / 1400, 1);
      setDisplay(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return <><span aria-hidden="true">{display}</span><span className="case-count-accessible">{value}</span></>;
}

export default function SomaCase() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [researchVisible, setResearchVisible] = useState(false);
  const [processVisible, setProcessVisible] = useState(false);
  const researchBoardRef = useRef<HTMLDivElement>(null);
  const processGridRef = useRef<HTMLDivElement>(null);
  const t = copy[locale];
  const portfolioCopy = translations[locale];

  useCaseScrollReveal(".soma-case", ".case-section-index,.case-overview-content,.case-challenge,.case-section-heading,.case-research-board,.case-insights-intro,.case-decision,.case-feature,.case-outcome-grid,.case-next,.case-evidence__intro,.case-evidence__decisions,.case-evidence__plan,.case-footer-main");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("portfolio-language");
      if (languageOptions.some((item) => item.code === stored)) setLocale(stored as Locale);
    } catch { /* Keep Portuguese if local storage is unavailable. */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : locale === "zh" ? "zh-CN" : locale;
    document.title = `Soma — ${locale === "pt" ? "Estudo de caso" : locale === "en" ? "Case study" : locale === "es" ? "Caso de estudio" : "设计案例"} | Nicolas Querci`;
    try { localStorage.setItem("portfolio-language", locale); } catch { /* Language remains active for this visit. */ }
  }, [locale]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: "-20% 0px -60% 0px" });
    ["top", ...sections].forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const board = researchBoardRef.current;
    if (!board) return;
    if (!("IntersectionObserver" in window)) {
      setResearchVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setResearchVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const grid = processGridRef.current;
    if (!grid) return;
    if (!("IntersectionObserver" in window)) {
      setProcessVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setProcessVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <main className={`soma-case locale-${locale}`}>
      <header className="site-header site-header-expanded case-site-header" aria-label={portfolioCopy.ui.header}>
        <a href="/" className="site-logo" aria-label={portfolioCopy.ui.home}>
          <img src="/logo.png" alt="" width="30" height="30" />
        </a>
        <HeaderNavigation label={portfolioCopy.ui.navigation} openLabel={portfolioCopy.ui.openMenu} closeLabel={portfolioCopy.ui.closeMenu} onOpen={() => setLanguageOpen(false)}>
          {portfolioLinks.map((link) => (
            <a key={link.id} href={`/#${link.id}`} className={link.id === "projetos" ? "is-active" : undefined} aria-current={link.id === "projetos" ? "page" : undefined}>
              {portfolioCopy.nav[link.key]}
            </a>
          ))}
        </HeaderNavigation>
        <div className="language-selector">
          <button className="language-button" type="button" aria-label={portfolioCopy.ui.selectLanguage} aria-expanded={languageOpen} aria-controls="case-language-dropdown" onClick={() => setLanguageOpen((open) => !open)}>
            <span aria-hidden="true" className="language-icon" />
          </button>
          <div id="case-language-dropdown" className={`language-dropdown${languageOpen ? " is-open" : ""}`} aria-hidden={!languageOpen} inert={!languageOpen}>
            {languageOptions.map((item) => (
              <button key={item.code} type="button" lang={item.lang} aria-current={locale === item.code ? "true" : undefined} onClick={() => { setLocale(item.code); setLanguageOpen(false); }}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="case-project-nav">
        <div className="case-project-nav-inner">
          <a className="case-nav-context" href="#top"><img src="/soma-brand-symbol-dark.svg" alt="Soma" /></a>
          <nav className="case-nav" aria-label={t.navLabel}>
            {sections.map((id, index) => <a key={id} href={`#${id}`} className={activeSection === id ? "active" : ""} aria-current={activeSection === id ? "location" : undefined}>{t.nav[index]}</a>)}
          </nav>
        </div>
      </div>

      <section id="top" className="case-hero">
        <div className="case-hero-noise" aria-hidden="true" />
        <div className="case-hero-inner">
          <div className="case-hero-copy">
            <h1 aria-label={`${t.hero[0]} ${t.hero[1]} ${t.heroScript}`}><span>{t.hero[0]}</span><span>{t.hero[1]}</span><em>{t.heroScript}</em></h1>
            <p>{t.heroLead}</p>
            <a className="case-primary-link" href="#overview">{t.explore}</a>
          </div>
          <div className="case-hero-art" aria-hidden="true">
            <img className="case-hero-image" src="/soma-hero-couple.png" alt="" />
          </div>
        </div>
      </section>

      <div className="case-meta-strip"><div className="case-container">{t.meta.map((label, i) => <div key={label}><span>{label}</span><strong>{t.metaValue[i]}</strong></div>)}</div></div>

      <section id="overview" className="case-section case-overview case-container">
        <div className="case-section-index">{t.overviewLabel}<img src="/soma-brand-symbol-dark.svg" alt="" aria-hidden="true" /></div>
        <div className="case-overview-content"><h2>{locale === "pt" ? <>{t.overviewTitle.split(". A ")[0]}.<br />A {t.overviewTitle.split(". A ")[1]}</> : t.overviewTitle}</h2><p>{t.overviewBody}</p></div>
        <div className="case-challenge"><span>{t.challengeLabel}</span><div><h3>{t.challengeTitle}</h3><p>{t.challengeBody}</p></div><span className="case-challenge-mark" aria-hidden="true">?</span></div>
      </section>

      <section id="research" className="case-section case-research">
        <div className="case-container">
          <div className="case-section-index">{t.researchLabel}<img src="/soma-brand-symbol-dark.svg" alt="" aria-hidden="true" /></div>
          <div className="case-section-heading"><h2>{t.researchTitle}</h2><p>{t.researchBody}</p></div>
          <div className="case-research-board" ref={researchBoardRef}><div className="case-sample"><span>{t.sampleLabel}</span><strong><AnimatedCount value={127} active={researchVisible} /></strong><h3>{t.participants}</h3><p>{t.participantsDetail}</p></div>
            <div className="case-stat-list">{[63,45,89].map((value, i) => <div className="case-stat" key={value}><span className="case-stat-value"><AnimatedCount value={value} active={researchVisible} /><small>%</small></span><div><p>{t.findings[i]}</p><div className="case-stat-track"><span style={{width: researchVisible ? `${value}%` : "0%"}} /></div></div></div>)}</div>
          </div>
        </div>
      </section>

      <section className="case-insights"><div className="case-container">
        <div className="case-section-index light">{t.insightLabel}<img src="/soma-brand-symbol-dark.svg" alt="" aria-hidden="true" /></div>
        <div className="case-insights-intro"><h2>{t.insightTitle}</h2><p>{t.insightBody}</p></div>
        <div className="case-decision-list">{t.decisions.map((decision) => <article className="case-decision" key={decision.number}><span className="decision-number">{decision.number}</span><h3>{decision.finding}</h3><span className="decision-arrow" aria-hidden="true">→</span><p>{decision.response}</p><span className="decision-tag">{decision.tag}</span></article>)}</div>
      </div></section>

      <section id="solution" className="case-section case-solution case-container">
        <div className="case-section-index">{t.solutionLabel}<img src="/soma-brand-symbol-dark.svg" alt="" aria-hidden="true" /></div>
        <div className="case-section-heading"><h2>{t.solutionTitle}</h2><p>{t.solutionBody}</p></div>
        <div className="case-feature-list">{t.features.map((feature, i) => <article className={`case-feature case-feature-${i + 1}`} key={feature.number}>
          <div className="case-feature-visual"><img src={["/soma-carousel-2.png", "/soma-carousel-1.png", "/soma-carousel-3.png"][i]} alt={feature.alt} loading="lazy" /><span>{feature.caption}</span></div>
          <div className="case-feature-copy"><span className="case-feature-number">{feature.number}</span><h3>{feature.title}</h3><p>{feature.body}</p><span className="feature-spark" aria-hidden="true">✳</span></div>
        </article>)}</div>
      </section>

      <section id="process" className="case-section case-process"><div className="case-container">
        <div className="case-section-index">{t.processLabel}<img src="/soma-brand-symbol-dark.svg" alt="" aria-hidden="true" /></div><h2>{t.processTitle}</h2>
        <div ref={processGridRef} className={`case-process-grid${processVisible ? " is-visible" : ""}`}>{t.processSteps.map((step) => <article key={step.number}><span>{step.number}</span><div className="case-process-line"><i /></div><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
      </div></section>

      <section className="case-section case-outcome case-container"><div className="case-section-index">{t.outcomeLabel}<img src="/soma-brand-symbol-dark.svg" alt="" aria-hidden="true" /></div>
        <div className="case-outcome-grid"><div><h2>{t.outcomeTitle}</h2><p>{t.outcomeBody}</p></div><div className="case-outcome-card"><span>{t.deliverablesLabel}</span>{t.outcomes.map((item, i) => <div key={item}><b>0{i + 1}</b><strong>{item}</strong><span>↗</span></div>)}</div></div>
        <div className="case-next"><span>{t.nextLabel}</span><h3>{t.nextTitle}</h3><p>{t.nextBody}</p></div>
      </section>

      <CaseEvidence caseId="soma" locale={locale} />
      <footer className="case-footer">
        <div className="case-container">
          <div className="case-footer-main">
            <h2 aria-label={`${t.endTitle} ${t.endScript}`}>{t.endTitle} <em>{t.endScript}</em></h2>
            <p>{t.endBody}</p>
            <a href="/#contato">{t.endCta}</a>
          </div>
          <div className="case-footer-bottom"><span>NICOLAS QUERCI / 2026</span><a href="/#projetos">{t.back}<span aria-hidden="true">↑</span></a></div>
        </div>
      </footer>
    </main>
  );
}
