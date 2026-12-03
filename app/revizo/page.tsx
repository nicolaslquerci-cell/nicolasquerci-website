"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- Vinext needs document navigation back to homepage sections. */

import { useEffect, useRef, useState } from "react";
import { languageOptions, translations, type Locale } from "../i18n";
import { HeaderNavigation } from "../HeaderNavigation";
import { CaseEvidence } from "../CaseEvidence";
import { useCaseScrollReveal } from "../useCaseScrollReveal";
import { RevizoLogo } from "./RevizoLogo";
import "../caseScrollReveal.css";
import "./revizo.css";

const portfolioLinks = [
  { id: "projetos", key: "projects" },
  { id: "sobre-mim", key: "about" },
  { id: "serviços", key: "services" },
  { id: "contato", key: "contact" },
] as const;
const sections = ["overview", "research", "solution", "process"] as const;
const featureImages = ["/revizo-figma-viewer.png", "/revizo-figma-compare.png", "/revizo-figma-approval.png"] as const;

type Copy = {
  nav: [string, string, string, string]; navLabel: string; topLabel: string;
  heroTitle: [string, string]; heroScript: string; heroLead: string; heroImageAlt: string; explore: string;
  role: string; roleValue: string; scope: string; scopeValue: string; format: string; formatValue: string;
  overviewLabel: string; overviewTitle: string; overviewBody: string; questionLabel: string; question: string;
  researchLabel: string; researchTitle: string; researchBody: string; peopleLabel: string;
  people: { role: string; need: string }[]; painLabel: string; pains: { title: string; body: string }[];
  solutionLabel: string; solutionTitle: string; solutionBody: string;
  features: { number: string; eyebrow: string; title: string; body: string; imageLabel: string }[];
  processLabel: string; processTitle: string; processBody: string; steps: { title: string; body: string }[];
  outcomeLabel: string; outcomeTitle: string; outcomeBody: string; deliverablesLabel: string; deliverables: string[];
  nextLabel: string; nextTitle: string; nextBody: string;
  endTitle: string; endScript: string; endBody: string; endCta: string; back: string;
};

const copy: Record<Locale, Copy> = {
  pt: {
    nav: ["Visão geral", "Pesquisa", "Solução", "Processo"], navLabel: "Navegação do case Revizo", topLabel: "Voltar ao início do case Revizo",
    heroTitle: ["Revisar em conjunto.", "Decidir com"], heroScript: "clareza.", heroLead: "Uma experiência para transformar renders, feedbacks e aprovações em um fluxo visual que toda a equipe consegue acompanhar.", heroImageAlt: "Dashboard do Revizo com projetos arquitetônicos, revisões e aprovações", explore: "Explorar o case",
    role: "Meu papel", roleValue: "UX Research · UX/UI Design", scope: "Escopo", scopeValue: "Pesquisa ao protótipo", format: "Produto", formatValue: "Plataforma desktop · Conceito",
    overviewLabel: "01 / O projeto", overviewTitle: "Quando o feedback perde a imagem, o trabalho perde contexto.", overviewBody: "Revizo é uma plataforma conceitual de revisão e aprovação de projetos 3D para artistas, arquitetos e clientes. Ela aproxima o comentário do ponto exato do render, organiza a evolução das versões e torna a decisão de aprovação explícita e rastreável.", questionLabel: "A pergunta de design", question: "Como tornar a revisão de renders tão clara para quem cria quanto para quem aprova?",
    researchLabel: "02 / Pesquisa", researchTitle: "Três perspectivas. Um fluxo compartilhado.", researchBody: "A síntese considera as necessidades de artistas 3D, arquitetos e clientes na troca de feedback, no controle de versões e na aprovação. Como amostra e roteiro de entrevistas não estão documentados neste case, esses atritos são tratados como hipóteses a verificar com os três perfis.", peopleLabel: "Quem participa da decisão", people: [
      { role: "Artista 3D", need: "Precisa de feedback visual e centralizado para evitar interpretar mensagens soltas." },
      { role: "Arquiteto / gestor", need: "Precisa acompanhar prazos, versões e o que ainda depende de revisão." },
      { role: "Cliente aprovador", need: "Precisa apontar ajustes e dar o aval sem aprender uma ferramenta complexa." },
    ], painLabel: "Atritos que orientaram o desenho", pains: [
      { title: "Comentários sem contexto", body: "Mensagens fora da imagem exigem explicações adicionais." },
      { title: "Versão errada em uso", body: "Sem histórico claro, correções podem partir de um render antigo." },
      { title: "Aprovação informal", body: "Um “pode seguir” no chat não registra o que foi aceito." },
      { title: "Ferramentas fragmentadas", body: "Arquivos e decisões ficam espalhados entre canais." },
    ],
    solutionLabel: "03 / Solução", solutionTitle: "O contexto acompanha cada decisão.", solutionBody: "O produto organiza o ciclo de revisão em três momentos: comentar sobre o render, comparar o que mudou e formalizar a aprovação. Cada tela resolve uma dúvida concreta do fluxo.", features: [
      { number: "01", eyebrow: "Feedback contextual", title: "O comentário mora na imagem.", body: "Marcadores apontam o local exato da observação no render. A conversa permanece vinculada ao elemento visual, com resposta e estado de resolução no mesmo lugar.", imageLabel: "Visualizador e comentários" },
      { number: "02", eyebrow: "Histórico de versões", title: "Comparar antes de decidir.", body: "Duas entregas lado a lado tornam ajustes verificáveis. O histórico conecta a nova versão ao pedido original, evitando depender da memória da equipe.", imageLabel: "Comparação de versões" },
      { number: "03", eyebrow: "Aprovação formal", title: "O aceite vira registro.", body: "O fluxo separa comentários resolvidos, revisão interna e decisão final. Assim fica claro quem aprovou, qual versão foi aceita e o que ainda está pendente.", imageLabel: "Tela de aprovação" },
    ],
    processLabel: "04 / Processo", processTitle: "Da dor dispersa a um fluxo legível.", processBody: "Organizei as necessidades de cada perfil, priorizei os pontos de atrito e transformei essas decisões em fluxos e interfaces. O processo partiu do contexto de uso para chegar a um protótipo claro e navegável.", steps: [
      { title: "Mapear", body: "Identificar artista, gestor e cliente e as necessidades de cada papel." },
      { title: "Priorizar", body: "Organizar comentários, versões e aprovação como tarefas centrais." },
      { title: "Prototipar", body: "Desenhar dashboard, visualizador, comparação e fluxo de aceite." },
      { title: "Validar a seguir", body: "Testar compreensão dos marcadores, comparação e confirmação com usuários." },
    ],
    outcomeLabel: "05 / Entrega", outcomeTitle: "Uma experiência desktop para decisões mais visíveis.", outcomeBody: "O resultado apresentado é um conceito de produto e suas interfaces. Não há dados publicados de uso ou impacto após lançamento; a próxima etapa seria validar o fluxo com usuários dos três perfis.", deliverablesLabel: "Artefatos do case", deliverables: ["Mapeamento de pesquisa", "Fluxos e wireframes", "Interface desktop de alta fidelidade", "Ciclo de revisão e aprovação"], nextLabel: "Próxima validação", nextTitle: "A clareza se confirma em uso.", nextBody: "Observar se o cliente localiza marcadores, se o gestor identifica a versão correta e se o artista entende o que precisa mudar — antes de medir tempo e retrabalho.",
    endTitle: "Gostou da forma como transformo", endScript: "complexidade em clareza?", endBody: "Vamos conversar sobre o seu produto e os pontos de decisão que merecem uma experiência melhor.", endCta: "Vamos conversar", back: "Voltar aos projetos",
  },
  en: {
    nav: ["Overview", "Research", "Solution", "Process"], navLabel: "Revizo case navigation", topLabel: "Back to the top of the Revizo case",
    heroTitle: ["Review together.", "Decide with"], heroScript: "clarity.", heroLead: "An experience that turns renders, feedback and approvals into a visual workflow the whole team can follow.", heroImageAlt: "Revizo dashboard with architecture projects, reviews and approvals", explore: "Explore the case",
    role: "My role", roleValue: "UX Research · UX/UI Design", scope: "Scope", scopeValue: "Research to prototype", format: "Product", formatValue: "Desktop platform · Concept",
    overviewLabel: "01 / The project", overviewTitle: "When feedback loses the image, work loses context.", overviewBody: "Revizo is a concept platform for reviewing and approving 3D projects. It brings comments to the precise point on a render, organizes version history and makes approval explicit and traceable.", questionLabel: "The design question", question: "How can render review be as clear for creators as it is for approvers?",
    researchLabel: "02 / Research", researchTitle: "Three perspectives. One shared workflow.", researchBody: "This synthesis considers the needs of 3D artists, architects and clients in feedback, version control and approval. Because a participant sample and interview script are not documented here, these friction points are hypotheses to check with all three roles.", peopleLabel: "Who makes the decision", people: [
      { role: "3D artist", need: "Needs visual, centralized feedback instead of scattered messages." }, { role: "Architect / manager", need: "Needs to track timelines, versions and pending reviews." }, { role: "Approving client", need: "Needs to request changes and approve work without a complex tool." },
    ], painLabel: "Friction points", pains: [
      { title: "Contextless comments", body: "Messages outside the image require extra explanation." }, { title: "Wrong version in use", body: "Without a clear history, revisions may start from an old render." }, { title: "Informal approval", body: "A quick chat reply does not record what was accepted." }, { title: "Fragmented tools", body: "Files and decisions are scattered across channels." },
    ],
    solutionLabel: "03 / Solution", solutionTitle: "Context follows every decision.", solutionBody: "The product structures review into three moments: comment on the render, compare changes and formalize approval. Each screen resolves a concrete question in the workflow.", features: [
      { number: "01", eyebrow: "Contextual feedback", title: "Comments live on the image.", body: "Markers point to the exact place in the render. Conversation, replies and resolution remain attached to the visual element.", imageLabel: "Viewer and comments" },
      { number: "02", eyebrow: "Version history", title: "Compare before deciding.", body: "Side-by-side versions make changes verifiable and connect each delivery to the original request.", imageLabel: "Version comparison" },
      { number: "03", eyebrow: "Formal approval", title: "Acceptance becomes a record.", body: "The flow separates resolved comments, internal review and the final decision, clarifying who approved which version.", imageLabel: "Approval screen" },
    ],
    processLabel: "04 / Process", processTitle: "From scattered pain points to a legible flow.", processBody: "I organized the needs of each user group, prioritized friction points and turned those decisions into flows and interfaces. The process began with the context of use and led to a clear, navigable prototype.", steps: [
      { title: "Map", body: "Identify artists, managers and clients and their needs." }, { title: "Prioritize", body: "Focus on comments, versions and approval." }, { title: "Prototype", body: "Design dashboard, viewer, comparison and acceptance flow." }, { title: "Validate next", body: "Test markers, comparison and confirmation with users." },
    ],
    outcomeLabel: "05 / Deliverables", outcomeTitle: "A desktop experience for more visible decisions.", outcomeBody: "The deliverable is a product concept and interface design. No post-launch usage or impact data is available; the next step is to validate the workflow with all three user groups.", deliverablesLabel: "Case artifacts", deliverables: ["Research map", "Flows and wireframes", "High-fidelity desktop UI", "Review and approval cycle"], nextLabel: "Next validation", nextTitle: "Clarity must be tested in use.", nextBody: "Observe whether clients find markers, managers identify the right version and artists understand the requested changes before measuring time or rework.",
    endTitle: "Like how I turn", endScript: "complexity into clarity?", endBody: "Let's talk about your product and the decisions that deserve a better experience.", endCta: "Let's talk", back: "Back to projects",
  },
  es: {
    nav: ["Resumen", "Investigación", "Solución", "Proceso"], navLabel: "Navegación del caso Revizo", topLabel: "Volver al inicio del caso Revizo",
    heroTitle: ["Revisar juntos.", "Decidir con"], heroScript: "claridad.", heroLead: "Una experiencia que convierte renders, comentarios y aprobaciones en un flujo visual compartido.", heroImageAlt: "Panel de Revizo con proyectos de arquitectura, revisiones y aprobaciones", explore: "Explorar el caso",
    role: "Mi rol", roleValue: "Investigación UX · Diseño UX/UI", scope: "Alcance", scopeValue: "De investigación a prototipo", format: "Producto", formatValue: "Plataforma de escritorio · Concepto",
    overviewLabel: "01 / El proyecto", overviewTitle: "Cuando el comentario pierde la imagen, el trabajo pierde contexto.", overviewBody: "Revizo es una plataforma conceptual para revisar y aprobar proyectos 3D. Sitúa los comentarios sobre el render, organiza las versiones y hace que la aprobación sea explícita y rastreable.", questionLabel: "La pregunta de diseño", question: "¿Cómo hacer que revisar renders sea claro para quien crea y para quien aprueba?",
    researchLabel: "02 / Investigación", researchTitle: "Tres perspectivas. Un flujo compartido.", researchBody: "La síntesis considera las necesidades de artistas 3D, arquitectos y clientes en comentarios, versiones y aprobación. Como la muestra y el guion de entrevistas no están documentados aquí, estas dificultades son hipótesis por comprobar con los tres perfiles.", peopleLabel: "Quién participa", people: [
      { role: "Artista 3D", need: "Necesita comentarios visuales y centralizados." }, { role: "Arquitecto / gestor", need: "Necesita seguir plazos, versiones y revisiones pendientes." }, { role: "Cliente aprobador", need: "Necesita señalar ajustes y aprobar sin una herramienta compleja." },
    ], painLabel: "Problemas que orientaron el diseño", pains: [
      { title: "Comentarios sin contexto", body: "Los mensajes fuera de la imagen requieren explicaciones." }, { title: "Versión equivocada", body: "Sin historial, se puede trabajar sobre un render antiguo." }, { title: "Aprobación informal", body: "Un mensaje no registra qué se aceptó." }, { title: "Herramientas fragmentadas", body: "Archivos y decisiones quedan dispersos." },
    ],
    solutionLabel: "03 / Solución", solutionTitle: "El contexto acompaña cada decisión.", solutionBody: "El producto organiza la revisión en tres momentos: comentar el render, comparar cambios y formalizar la aprobación.", features: [
      { number: "01", eyebrow: "Comentarios contextuales", title: "El comentario vive en la imagen.", body: "Marcadores señalan el lugar exacto del render. Conversación y resolución permanecen unidas al elemento visual.", imageLabel: "Visor y comentarios" },
      { number: "02", eyebrow: "Historial de versiones", title: "Comparar antes de decidir.", body: "Las versiones lado a lado permiten verificar cambios y recordar la solicitud original.", imageLabel: "Comparación de versiones" },
      { number: "03", eyebrow: "Aprobación formal", title: "La aceptación queda registrada.", body: "El flujo separa comentarios resueltos, revisión interna y decisión final.", imageLabel: "Pantalla de aprobación" },
    ],
    processLabel: "04 / Proceso", processTitle: "De problemas dispersos a un flujo claro.", processBody: "Organicé las necesidades de cada perfil, prioricé los puntos de fricción y convertí esas decisiones en flujos e interfaces. El proceso partió del contexto de uso para llegar a un prototipo claro y navegable.", steps: [
      { title: "Mapear", body: "Identificar perfiles y necesidades." }, { title: "Priorizar", body: "Centrarse en comentarios, versiones y aprobación." }, { title: "Prototipar", body: "Diseñar dashboard, visor, comparación y aceptación." }, { title: "Validar después", body: "Probar el flujo con usuarios." },
    ],
    outcomeLabel: "05 / Entrega", outcomeTitle: "Una experiencia de escritorio para decisiones visibles.", outcomeBody: "La entrega es un concepto de producto y sus interfaces. No hay datos publicados tras un lanzamiento; el siguiente paso es validar el flujo con los tres perfiles.", deliverablesLabel: "Artefactos", deliverables: ["Mapa de investigación", "Flujos y wireframes", "Interfaz de alta fidelidad", "Ciclo de revisión y aprobación"], nextLabel: "Próxima validación", nextTitle: "La claridad se confirma en uso.", nextBody: "Observar si el cliente encuentra los marcadores, el gestor identifica la versión correcta y el artista entiende los cambios solicitados.",
    endTitle: "¿Te gusta cómo convierto", endScript: "complejidad en claridad?", endBody: "Hablemos de tu producto y de sus decisiones de diseño.", endCta: "Hablemos", back: "Volver a proyectos",
  },
  zh: {
    nav: ["项目概览", "用户研究", "设计方案", "设计过程"], navLabel: "Revizo 案例导航", topLabel: "返回 Revizo 案例顶部",
    heroTitle: ["一起审阅，", "清晰地"], heroScript: "做决定。", heroLead: "将渲染图、反馈与审批整合为团队都能理解的可视化工作流程。", heroImageAlt: "展示建筑项目、审阅与审批的 Revizo 控制台", explore: "浏览案例",
    role: "我的职责", roleValue: "用户研究 · UX/UI 设计", scope: "项目范围", scopeValue: "从研究到原型", format: "产品", formatValue: "桌面平台 · 概念项目",
    overviewLabel: "01 / 项目介绍", overviewTitle: "反馈脱离图像，工作就失去语境。", overviewBody: "Revizo 是用于 3D 项目审阅与审批的概念平台。它把评论锚定在渲染图上，整理版本历史，并使审批决定清晰可追溯。", questionLabel: "设计问题", question: "如何让创作者和审批者都能清晰地审阅渲染图？",
    researchLabel: "02 / 用户研究", researchTitle: "三种视角，同一条协作流程。", researchBody: "本节从 3D 艺术家、建筑师和客户的需求出发，梳理反馈、版本和审批问题。由于此案例未记录参与者样本或访谈提纲，这些问题作为待验证的设计假设呈现。", peopleLabel: "参与决策的人", people: [
      { role: "3D 艺术家", need: "需要集中、可视化的反馈，避免解读零散消息。" }, { role: "建筑师 / 管理者", need: "需要跟进进度、版本和待审事项。" }, { role: "审批客户", need: "需要轻松指出修改并完成确认。" },
    ], painLabel: "关键问题", pains: [
      { title: "评论缺少语境", body: "离开图像的消息需要额外解释。" }, { title: "使用了错误版本", body: "缺少历史记录时可能基于旧图修改。" }, { title: "非正式审批", body: "聊天回复无法明确记录接受的内容。" }, { title: "工具分散", body: "文件和决定散落在多个渠道。" },
    ],
    solutionLabel: "03 / 设计方案", solutionTitle: "让每个决定都有上下文。", solutionBody: "产品将审阅分为三个环节：在图像上评论、比较变化、正式确认。", features: [
      { number: "01", eyebrow: "语境化反馈", title: "评论留在图像上。", body: "标记指向渲染图的具体位置，讨论和处理状态与视觉元素保持关联。", imageLabel: "查看器与评论" },
      { number: "02", eyebrow: "版本历史", title: "先比较，再决定。", body: "并排版本使修改清晰可查，并保留原始需求。", imageLabel: "版本对比" },
      { number: "03", eyebrow: "正式审批", title: "确认形成记录。", body: "流程区分已解决评论、内部检查和最终决定。", imageLabel: "审批页面" },
    ],
    processLabel: "04 / 设计过程", processTitle: "从分散的问题到清晰的流程。", processBody: "我梳理了各类用户的需求，确定主要摩擦点的优先级，并将这些设计决策转化为流程和界面。整个过程从使用情境出发，最终形成清晰、可浏览的原型。", steps: [
      { title: "梳理", body: "识别不同角色及其需求。" }, { title: "排序", body: "聚焦评论、版本和审批。" }, { title: "原型", body: "设计仪表板、查看器、对比和确认流程。" }, { title: "后续验证", body: "与用户测试标记、对比和确认。" },
    ],
    outcomeLabel: "05 / 交付", outcomeTitle: "让决策更清晰的桌面体验。", outcomeBody: "交付内容是产品概念与界面设计。当前没有发布后的使用或效果数据；下一步应与三类用户验证流程。", deliverablesLabel: "案例材料", deliverables: ["研究梳理", "流程与线框图", "高保真桌面界面", "审阅与审批流程"], nextLabel: "下一步验证", nextTitle: "清晰程度需要在使用中验证。", nextBody: "观察客户能否找到标记、管理者能否确认正确版本、艺术家能否理解修改要求。",
    endTitle: "喜欢我将", endScript: "复杂变清晰的方式吗？", endBody: "欢迎聊聊你的产品和需要更好体验的决策。", endCta: "联系我", back: "返回项目",
  },
};

export default function RevizoCase() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [processVisible, setProcessVisible] = useState(false);
  const processGridRef = useRef<HTMLDivElement>(null);
  const t = copy[locale];
  const portfolioCopy = translations[locale];

  useCaseScrollReveal(".revizo-case", ".revizo-section-index,.revizo-overview-grid,.revizo-question,.revizo-section-intro,.revizo-people article,.revizo-pain-grid article,.revizo-feature,.revizo-outcome-grid,.revizo-next,.case-evidence__intro,.case-evidence__decisions,.case-evidence__plan,.revizo-footer-main");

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
    document.title = `Revizo — ${locale === "pt" ? "Estudo de caso" : locale === "en" ? "Case study" : locale === "es" ? "Caso de estudio" : "设计案例"} | Nicolas Querci`;
    try { localStorage.setItem("portfolio-language", locale); } catch { /* Keep the active language for this visit. */ }
  }, [locale]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: "-20% 0px -60% 0px" });
    ["top", ...sections].forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const grid = processGridRef.current;
    if (!grid) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setProcessVisible(true);
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return <main className={`revizo-case locale-${locale}`}>
    <header className="site-header site-header-expanded revizo-site-header" aria-label={portfolioCopy.ui.header}>
      <a href="/" className="site-logo" aria-label={portfolioCopy.ui.home}><img src="/logo.png" alt="" width="30" height="30" /></a>
      <HeaderNavigation label={portfolioCopy.ui.navigation} openLabel={portfolioCopy.ui.openMenu} closeLabel={portfolioCopy.ui.closeMenu} onOpen={() => setLanguageOpen(false)}>{portfolioLinks.map((link) => <a key={link.id} href={`/#${link.id}`} className={link.id === "projetos" ? "is-active" : undefined} aria-current={link.id === "projetos" ? "page" : undefined}>{portfolioCopy.nav[link.key]}</a>)}</HeaderNavigation>
      <div className="language-selector"><button className="language-button" type="button" aria-label={portfolioCopy.ui.selectLanguage} aria-expanded={languageOpen} aria-controls="revizo-language-dropdown" onClick={() => setLanguageOpen((open) => !open)}><span aria-hidden="true" className="language-icon" /></button>
        <div id="revizo-language-dropdown" className={`language-dropdown${languageOpen ? " is-open" : ""}`} aria-hidden={!languageOpen} inert={!languageOpen}>{languageOptions.map((item) => <button key={item.code} type="button" lang={item.lang} aria-current={locale === item.code ? "true" : undefined} onClick={() => { setLocale(item.code); setLanguageOpen(false); }}>{item.label}</button>)}</div>
      </div>
    </header>
    <div className="revizo-project-nav"><div className="revizo-project-nav-inner"><a href="#top" aria-label={t.topLabel}><RevizoLogo variant="mark" /></a><nav aria-label={t.navLabel}>{sections.map((id, i) => <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : ""} aria-current={activeSection === id ? "location" : undefined}>{t.nav[i]}</a>)}</nav></div></div>

    <section id="top" className="revizo-hero"><div className="revizo-container revizo-hero-layout"><div className="revizo-hero-copy"><h1><span>{t.heroTitle[0]}</span><span>{t.heroTitle[1]} <em>{t.heroScript}</em></span></h1><p>{t.heroLead}</p><a href="#overview" className="revizo-primary-link">{t.explore}</a></div></div></section>
    <div className="revizo-meta"><div className="revizo-container"><div><small>{t.role}</small><strong>{t.roleValue}</strong></div><div><small>{t.scope}</small><strong>{t.scopeValue}</strong></div><div><small>{t.format}</small><strong>{t.formatValue}</strong></div></div></div>

    <section id="overview" className="revizo-section revizo-container"><div className="revizo-section-index"><span>{t.overviewLabel}</span><RevizoLogo variant="mark" /></div><div className="revizo-overview-grid"><h2>{t.overviewTitle}</h2><p>{t.overviewBody}</p></div><div className="revizo-question"><span>{t.questionLabel}</span><strong>{t.question}</strong></div></section>

    <section id="research" className="revizo-section revizo-research"><div className="revizo-container"><div className="revizo-section-index"><span>{t.researchLabel}</span><RevizoLogo variant="mark" /></div><div className="revizo-section-intro"><h2>{t.researchTitle}</h2><p>{t.researchBody}</p></div><h3 className="revizo-small-title">{t.peopleLabel}</h3><div className="revizo-people">{t.people.map((person, i) => <article key={person.role}><span>0{i + 1}</span><h4>{person.role}</h4><p>{person.need}</p></article>)}</div><h3 className="revizo-small-title">{t.painLabel}</h3><div className="revizo-pain-grid">{t.pains.map((pain, i) => <article key={pain.title}><span>0{i + 1} / 04</span><h4>{pain.title}</h4><p>{pain.body}</p></article>)}</div></div></section>

    <section id="solution" className="revizo-section revizo-solution"><div className="revizo-container"><div className="revizo-section-index"><span>{t.solutionLabel}</span><RevizoLogo variant="mark" /></div><div className="revizo-section-intro"><h2>{t.solutionTitle}</h2><p>{t.solutionBody}</p></div><div className="revizo-feature-list">{t.features.map((feature, i) => <article key={feature.number} className="revizo-feature"><div className="revizo-feature-copy"><span>{feature.number} / {feature.eyebrow}</span><h3>{feature.title}</h3><p>{feature.body}</p></div><div className="revizo-feature-visual"><img src={featureImages[i]} alt={feature.imageLabel} loading="lazy" /></div></article>)}</div></div></section>

    <section id="process" className="revizo-section revizo-process"><div className="revizo-container"><div className="revizo-section-index"><span>{t.processLabel}</span><RevizoLogo variant="mark" /></div><div className="revizo-section-intro"><h2>{t.processTitle}</h2><p>{t.processBody}</p></div><div ref={processGridRef} className={`revizo-steps${processVisible ? " is-visible" : ""}`}>{t.steps.map((step, i) => <article key={step.title}><span>0{i + 1}</span><div className="revizo-step-line" /><h3>{step.title}</h3><p>{step.body}</p></article>)}</div></div></section>

    <section className="revizo-section revizo-outcome"><div className="revizo-container"><div className="revizo-section-index"><span>{t.outcomeLabel}</span><RevizoLogo variant="mark" /></div><div className="revizo-outcome-grid"><div><h2>{t.outcomeTitle}</h2><p>{t.outcomeBody}</p></div><div className="revizo-deliverables"><span>{t.deliverablesLabel}</span>{t.deliverables.map((item, i) => <div key={item}><b>0{i + 1}</b><strong>{item}</strong></div>)}</div></div><div className="revizo-next"><span>{t.nextLabel}</span><h3>{t.nextTitle}</h3><p>{t.nextBody}</p></div></div></section>

    <CaseEvidence caseId="revizo" locale={locale} />
    <footer className="revizo-footer"><div className="revizo-container"><div className="revizo-footer-main"><h2>{t.endTitle} <em>{t.endScript}</em></h2><p>{t.endBody}</p><a href="/#contato">{t.endCta}</a></div><div className="revizo-footer-bottom"><span>NICOLAS QUERCI / 2026</span><a href="/#projetos">{t.back} <span aria-hidden="true">↑</span></a></div></div></footer>
  </main>;
}
