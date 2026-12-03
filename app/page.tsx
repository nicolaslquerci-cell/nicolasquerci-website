"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { languageOptions, translations, type Locale } from "./i18n";
import { HeaderNavigation } from "./HeaderNavigation";
import { RevizoLogo } from "./revizo/RevizoLogo";
import { useCaseScrollReveal } from "./useCaseScrollReveal";
import "./caseScrollReveal.css";

const navLinks = [
  { id: "projetos", key: "projects" },
  { id: "sobre-mim", key: "about" },
  { id: "serviços", key: "services" },
  { id: "contato", key: "contact" },
] as const;
const somaProjectImages = ["/soma-project.png", "/soma-carousel-1.png", "/soma-carousel-2.png", "/soma-carousel-3.png"];
const revizoProjectImages = ["/revizo-mockup-dashboard.png", "/revizo-mockup-viewer.png", "/revizo-mockup-compare.png", "/revizo-mockup-approval.png"];
const ventrixProjectImages = ["/ventrix-home-overview.png", "/ventrix-home-flow.png", "/ventrix-home-review.png"];
const cargoProjectImages = ["/cargo-chaos/mockup-angle-gameplay.png", "/cargo-chaos/mockup-angle-main-menu.png", "/cargo-chaos/mockup-angle-play-menu.png", "/cargo-chaos/mockup-angle-lobby.png"];
const cargoImageAlts: Record<Locale, [string, string, string, string]> = {
  pt: ["Gameplay de Cargo Chaos em monitor desktop", "Menu principal de Cargo Chaos em monitor", "Seleção de modo de Cargo Chaos em monitor", "Lobby cooperativo de Cargo Chaos em monitor"],
  en: ["Cargo Chaos gameplay on a desktop monitor", "Cargo Chaos main menu on a monitor", "Cargo Chaos mode selection on a monitor", "Cargo Chaos cooperative lobby on a monitor"],
  es: ["Partida de Cargo Chaos en un monitor", "Menú principal de Cargo Chaos en un monitor", "Selección de modo de Cargo Chaos en un monitor", "Sala cooperativa de Cargo Chaos en un monitor"],
  zh: ["显示器上的 Cargo Chaos 游戏画面", "显示器上的 Cargo Chaos 主菜单", "显示器上的 Cargo Chaos 模式选择", "显示器上的 Cargo Chaos 合作大厅"],
};
const ventrixImageAlts: Record<Locale, [string, string, string]> = {
  pt: ["Terminal Ventrix e aplicativo mobile em mockup de estúdio", "Jornada mobile Ventrix em três celulares", "Revisão de operação Ventrix em monitor"],
  en: ["Ventrix terminal and mobile app in a studio mockup", "Ventrix mobile journey on three phones", "Ventrix trade review on a monitor"],
  es: ["Terminal Ventrix y aplicación móvil en un mockup de estudio", "Recorrido móvil de Ventrix en tres teléfonos", "Revisión de operación Ventrix en un monitor"],
  zh: ["Ventrix 桌面终端与移动应用展示", "三台手机展示 Ventrix 移动流程", "显示 Ventrix 交易复核的显示器"],
};
const revizoImageAlts: Record<Locale, [string, string, string, string]> = {
  pt: ["Dashboard do Revizo em monitor desktop", "Revisão de render com comentários no monitor", "Comparação de versões do Revizo em monitor desktop", "Fluxo de aprovação do Revizo em monitor desktop"],
  en: ["Revizo dashboard on a desktop monitor", "Render review with comments on a monitor", "Revizo version comparison on a desktop monitor", "Revizo approval flow on a desktop monitor"],
  es: ["Panel de Revizo en un monitor de escritorio", "Revisión de render con comentarios en un monitor", "Comparación de versiones de Revizo en un monitor", "Flujo de aprobación de Revizo en un monitor"],
  zh: ["桌面显示器上的 Revizo 控制台", "显示器上的渲染图评论界面", "显示器上的 Revizo 版本对比", "显示器上的 Revizo 审批流程"],
};
const revizoProjectCopy: Record<Locale, { lines: [string, string]; script: string; description: string; tags: [string, string, string, string] }> = {
  pt: { lines: ["Revisão de projetos 3D", "com decisões"], script: "claras.", description: "Revizo reúne renders, comentários, versões e aprovações em um único fluxo para equipes de arquitetura e visualização 3D. A experiência desktop transforma feedback disperso em decisões visuais, rastreáveis e mais fáceis de acompanhar.", tags: ["UX Research", "Figma", "Product Design", "Desktop"] },
  en: { lines: ["3D project reviews", "with clearer"], script: "decisions.", description: "Revizo brings renders, comments, versions and approvals into one workflow for architecture and 3D visualization teams. The desktop experience turns scattered feedback into visual, traceable decisions.", tags: ["UX Research", "Figma", "Product Design", "Desktop"] },
  es: { lines: ["Revisión de proyectos 3D", "con decisiones"], script: "claras.", description: "Revizo reúne renders, comentarios, versiones y aprobaciones en un solo flujo para equipos de arquitectura y visualización 3D. La experiencia de escritorio convierte comentarios dispersos en decisiones visuales y rastreables.", tags: ["Investigación UX", "Figma", "Diseño de producto", "Escritorio"] },
  zh: { lines: ["3D 项目审阅", "让决策更"], script: "清晰。", description: "Revizo 将建筑与 3D 可视化团队的渲染图、评论、版本和审批整合到同一个工作流程中，让分散的反馈变成直观且可追溯的决策。", tags: ["用户研究", "Figma", "产品设计", "桌面端"] },
};
const ventrixProjectCopy: typeof revizoProjectCopy = {
  pt: { lines: ["Mercado com clareza.", "Decisões com"], script: "contexto.", description: "Ventrix é um conceito de plataforma de operações financeiras para desktop e mobile. O fluxo conecta leitura do mercado, configuração da operação e revisão do risco para ajudar pessoas a entender o que está em jogo antes de decidir.", tags: ["Product Design", "Fintech", "Trading", "Desktop + Mobile"] },
  en: { lines: ["A clearer market.", "Decisions with"], script: "context.", description: "Ventrix is a concept trading platform for desktop and mobile. Its flow connects market reading, trade setup and risk review so people can understand what is at stake before deciding.", tags: ["Product Design", "Fintech", "Trading", "Desktop + Mobile"] },
  es: { lines: ["Mercado con claridad.", "Decisiones con"], script: "contexto.", description: "Ventrix es un concepto de plataforma de operaciones para escritorio y móvil. Su flujo conecta lectura del mercado, configuración y revisión del riesgo antes de decidir.", tags: ["Diseño de producto", "Fintech", "Trading", "Escritorio + Móvil"] },
  zh: { lines: ["清晰理解市场。", "有依据地"], script: "做决定。", description: "Ventrix 是面向桌面端与移动端的概念交易平台。流程连接市场信息、交易设置与风险复核，帮助用户在决策前了解相关影响。", tags: ["产品设计", "金融科技", "交易", "桌面 + 移动端"] },
};
const cargoProjectCopy: typeof revizoProjectCopy = {
  pt: { lines: ["Mover junto muda tudo.", "Até o"], script: "caos.", description: "Cargo Chaos é um jogo cooperativo de mudanças para desktop. Desenhei menus, lobby e HUD para transformar uma partida frenética em objetivos, tempo e ações que a equipe consegue entender de relance.", tags: ["Game UI", "HUD", "Co-op", "Desktop"] },
  en: { lines: ["Moving together", "changes the"], script: "chaos.", description: "Cargo Chaos is a desktop cooperative moving game. I designed menus, lobby and HUD so the team can read objectives, time and actions at a glance during a hectic match.", tags: ["Game UI", "HUD", "Co-op", "Desktop"] },
  es: { lines: ["Mover en equipo", "cambia el"], script: "caos.", description: "Cargo Chaos es un juego cooperativo de mudanzas para escritorio. Diseñé menús, sala e interfaz de partida para comunicar objetivos, tiempo y acciones de un vistazo.", tags: ["UI de juegos", "HUD", "Cooperativo", "Escritorio"] },
  zh: { lines: ["一起搬运，", "让混乱变得"], script: "有趣。", description: "Cargo Chaos 是桌面端合作搬家游戏。我设计了菜单、房间和游戏 HUD，让队友在热闹的比赛中一眼看清目标、时间与操作。", tags: ["游戏界面", "HUD", "合作", "桌面端"] },
};
const skillToolGroups = [
  {
    title: "UX Research & Teste de Usabilidade",
    items: [
      { label: "Maze", icon: "maze" },
      { label: "Usertesting", icon: "usertesting" },
    ],
  },
  {
    title: "Design & Prototipação",
    items: [
      { label: "Figma", icon: "figma" },
      { label: "FigJam", icon: "figma" },
      { label: "Photoshop", icon: "photoshop" },
      { label: "Illustrator", icon: "illustrator" },
    ],
  },
  {
    title: "Systems & Handoff",
    items: [
      { label: "Design Systems", icon: "systems" },
      { label: "Componentes", icon: "components" },
      { label: "Variáveis", icon: "variables" },
      { label: "Design Tokens", icon: "tokens" },
      { label: "Dev Handoff", icon: "handoff" },
    ],
  },
  {
    title: "Dados & Otimização",
    items: [
      { label: "Google Analytics", icon: "analytics" },
      { label: "Métricas de Produto", icon: "metrics" },
      { label: "Análise de Comportamento", icon: "behavior" },
    ],
  },
  {
    title: "Front-end & Tecnologia",
    items: [
      { label: "HTML", icon: "html" },
      { label: "CSS", icon: "css" },
      { label: "JavaScript", icon: "javascript" },
      { label: "React", icon: "react" },
      { label: "Git/Github", icon: "git" },
    ],
  },
];
const skillToolIcons: Record<string, string> = {
  analytics: "/tool-icon-analytics.png",
  behavior: "/tool-icon-analisedecomportamento.svg",
  components: "/tool-icon-componentes.svg",
  css: "/tool-icon-css.svg",
  git: "/tool-icon-github.svg",
  handoff: "/tool-icon-devhandoff.svg",
  html: "/tool-icon-html.svg",
  javascript: "/tool-icon-javascript.svg",
  metrics: "/tool-icon-metricasdeproduto.svg",
  react: "/tool-icon-react.svg",
  systems: "/tool-icon-designsystems.svg",
  tokens: "/tool-icon-designtokens.svg",
  variables: "/tool-icon-variaveis.svg",
  figma: "/tool-icon-figma.png",
  illustrator: "/tool-icon-illustrator.png",
  maze: "/tool-icon-maze.png",
  usertesting: "/tool-icon-usertesting.png",
};
export default function Home() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [languageReady, setLanguageReady] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [isAboutMenuOpen, setIsAboutMenuOpen] = useState(false);
  const [activeAboutView, setActiveAboutView] = useState("sobre-mim");
  const [isAboutViewChanging, setIsAboutViewChanging] = useState(false);
  const [isHeaderExpanded, setIsHeaderExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [activeProjectImageIndex, setActiveProjectImageIndex] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isProjectDescriptionExpanded, setIsProjectDescriptionExpanded] = useState(false);
  const projectDescriptionRef = useRef<HTMLParagraphElement>(null);
  const t = translations[locale];
  const isRevizoActive = activeProjectIndex === 1;
  const isVentrixActive = activeProjectIndex === 2;
  const isCargoActive = activeProjectIndex === 3;
  const projectCopy = isCargoActive ? cargoProjectCopy[locale] : isVentrixActive ? ventrixProjectCopy[locale] : isRevizoActive ? revizoProjectCopy[locale] : t.project;
  const projectSlides = isCargoActive ? cargoProjectImages : isVentrixActive ? ventrixProjectImages : isRevizoActive ? revizoProjectImages : somaProjectImages;
  const projectHref = isCargoActive ? "/cargo-chaos" : isVentrixActive ? "/ventrix" : isRevizoActive ? "/revizo" : "/soma";
  const projectTags = isCargoActive ? cargoProjectCopy[locale].tags : isVentrixActive ? ventrixProjectCopy[locale].tags : isRevizoActive ? revizoProjectCopy[locale].tags : ["UserTesting", "FigJam", "Figma", t.project.mobile];

  useEffect(() => {
    const updateDescriptionHeight = () => {
      const description = projectDescriptionRef.current;
      if (description) {
        description.style.setProperty("--project-description-full-height", `${description.scrollHeight}px`);
      }
    };

    updateDescriptionHeight();
    window.addEventListener("resize", updateDescriptionHeight);
    return () => window.removeEventListener("resize", updateDescriptionHeight);
  }, [projectCopy.description]);

  useCaseScrollReveal(
    ".site-shell",
    ".projects-grid,.about-grid,.services-intro,.services-card,.contact-content,.contact-footer",
  );

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("portfolio-language");
    } catch { /* Storage can be unavailable in private browsing. */ }
    const timeout = window.setTimeout(() => {
      if (languageOptions.some((option) => option.code === saved)) setLocale(saved as Locale);
      setLanguageReady(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!languageReady) return;
    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
    try { window.localStorage.setItem("portfolio-language", locale); } catch { /* Keep the active language for this visit. */ }
  }, [locale, languageReady, t.htmlLang, t.meta.title, t.meta.description]);

  useEffect(() => {
    const updateHeader = () => {
      const projectsSection = document.getElementById("projetos");
      const aboutSection = document.getElementById("sobre-mim");
      const servicesSection = document.getElementById("serviços");
      const contactSection = document.getElementById("contato");

      if (!projectsSection) {
        return;
      }

      const projectsTop = projectsSection.getBoundingClientRect().top;
      const aboutTop = aboutSection?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const servicesTop = servicesSection?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const contactTop = contactSection?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;

      setIsHeaderExpanded(projectsTop <= 120);

      if (contactTop <= 160) {
        setActiveSection("contato");
        return;
      }

      if (servicesTop <= 160) {
        setActiveSection("serviços");
        return;
      }

      if (aboutTop <= 160) {
        setActiveSection("sobre-mim");
        return;
      }

      if (projectsTop <= 160) {
        setActiveSection("projetos");
        return;
      }

      setActiveSection("");
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, []);

  useEffect(() => {
    if (projectSlides.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveProjectImageIndex((currentIndex) =>
        (currentIndex + 1) % projectSlides.length,
      );
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, [activeProjectIndex, projectSlides.length]);

  const changeProject = (direction: -1 | 1) => {
    setActiveProjectIndex((index) => (index + direction + 4) % 4);
    setActiveProjectImageIndex(0);
    setIsProjectDescriptionExpanded(false);
  };

  const changeAboutView = (nextView: string) => {
    setIsAboutMenuOpen(false);

    if (nextView === activeAboutView) {
      return;
    }

    setIsAboutViewChanging(true);

    window.setTimeout(() => {
      setActiveAboutView(nextView);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setIsAboutViewChanging(false));
      });
    }, 180);
  };

  const scrollAboutIntoCenter = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    const aboutSection = document.getElementById("sobre-mim");
    if (!aboutSection) return;

    const contentPanels = aboutSection.querySelectorAll<HTMLElement>(
      ".about-image-card, .about-content, .philosophy-content, .philosophy-image-card, .skills-content, .skills-toolkit, .trajectory-intro, .trajectory-timeline",
    );
    const bounds = Array.from(contentPanels, (panel) => panel.getBoundingClientRect());
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (window.location.hash !== "#sobre-mim") {
      window.history.pushState(null, "", "#sobre-mim");
    }

    if (!bounds.length) {
      aboutSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      return;
    }

    const contentTop = Math.min(...bounds.map((rect) => rect.top));
    const contentBottom = Math.max(...bounds.map((rect) => rect.bottom));
    const contentHeight = contentBottom - contentTop;
    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 80;
    const controlsTop = aboutSection.querySelector(".about-section-actions")?.getBoundingClientRect().top ?? contentTop;
    if (window.matchMedia("(max-width: 700px)").matches) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + controlsTop - headerHeight - 16),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      return;
    }
    const groupTop = Math.min(controlsTop, contentTop);
    const groupHeight = contentBottom - groupTop;
    const canCenterWholeGroup = groupHeight + headerHeight + 24 <= window.innerHeight;
    const focusTop = canCenterWholeGroup ? groupTop : contentTop;
    const focusHeight = canCenterWholeGroup ? groupHeight : contentHeight;
    const targetTop = Math.max(headerHeight + 24, (window.innerHeight - focusHeight) / 2);

    window.scrollTo({
      top: Math.max(0, window.scrollY + focusTop - targetTop),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const aboutViewClassName = isAboutViewChanging ? " is-switching" : "";
  const aboutPillLabel =
    activeAboutView === "filosofia"
      ? t.about.labels.philosophy
      : activeAboutView === "skills"
        ? t.about.labels.skills
        : activeAboutView === "trajetoria"
          ? t.about.labels.trajectory
        : t.about.labels.about;
  const aboutPillClassName =
    activeAboutView === "filosofia"
      ? " is-compact"
      : activeAboutView === "skills"
        ? " is-wide"
        : activeAboutView === "trajetoria"
          ? " is-compact"
        : "";

  return (
    <main id="top" className={`site-shell locale-${locale}`}>
      <div className="site-grid">
        <header
          className={`site-header${isHeaderExpanded ? " site-header-expanded" : ""}`}
          aria-label={t.ui.header}
        >
          <a href="#top" className="site-logo" aria-label={t.ui.home}>
            <img src="/logo.png" alt="" width="30" height="30" />
          </a>

          <HeaderNavigation label={t.ui.navigation} openLabel={t.ui.openMenu} closeLabel={t.ui.closeMenu} onOpen={() => setIsLanguageMenuOpen(false)}>
            {navLinks.map((link) => {
              const isActive = link.id === activeSection;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={link.id === "sobre-mim" ? scrollAboutIntoCenter : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={isActive ? "is-active" : undefined}
                >
                  {t.nav[link.key]}
                </a>
              );
            })}
          </HeaderNavigation>

          <div className="language-selector">
            <button
              className="language-button"
              type="button"
              aria-label={t.ui.selectLanguage}
              aria-expanded={isLanguageMenuOpen}
              aria-controls="language-dropdown"
              onClick={() => setIsLanguageMenuOpen((isOpen) => !isOpen)}
            >
              <span aria-hidden="true" className="language-icon" />
            </button>

            <div
              id="language-dropdown"
              className={`language-dropdown${isLanguageMenuOpen ? " is-open" : ""}`}
              aria-hidden={!isLanguageMenuOpen}
              inert={!isLanguageMenuOpen}
            >
              {languageOptions.map((language) => (
                <button
                  type="button"
                  key={language.code}
                  lang={language.lang}
                  aria-current={locale === language.code ? "true" : undefined}
                  onClick={() => { setLocale(language.code); setIsLanguageMenuOpen(false); }}
                >
                  {language.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="hero-copy" aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero-title">
            <span>{t.hero.lines[0]}</span>
            <span>{t.hero.lines[1]}</span>
            <span className="hero-title-script">{t.hero.script}</span>
          </h1>
          <p className="hero-description">{t.hero.description}</p>
          <div className="hero-actions">
            <a href="#projetos" className="hero-button">
              <span>{t.nav.projects}</span>
            </a>
            <a href="#contato" className="hero-button">
              <span>{t.nav.contact}</span>
            </a>
          </div>
        </section>

        <div className="hero-photo">
          <div className="hero-photo-inner">
            <img src="/hero-photo.png" alt="Nicolas Querci" />
          </div>
          <img
            className="hero-credential-stamp"
            src="/hero-badge-uxdi.png"
            alt="Certificação UX Design Institute"
            width="128"
            height="128"
          />
        </div>
        <div className="skill-pills" aria-label={t.ui.specialties}>
          {(["frontend", "figma", "ux", "experience"] as const).map((skill, index) => (
            <span className={`skill-pill skill-pill-${skill}`} key={skill}>
              <span className="skill-pill-badge" aria-hidden="true" />
              <span>{t.hero.badges[index]}</span>
            </span>
          ))}
        </div>
      </div>
      <section id="projetos" className="projects-section" data-project={isCargoActive ? "cargo" : isVentrixActive ? "ventrix" : isRevizoActive ? "revizo" : "soma"} aria-label={t.ui.projects}>
        <div className="projects-grid">
          <div className="project-header-row">
            <div className="project-brand" key={`brand-${activeProjectIndex}`}>
              {isCargoActive ? <img className="project-logo project-cargo-logo" src="/cargo-chaos/logo-main.png" alt="Cargo Chaos" /> : isVentrixActive ? <img className="project-logo project-ventrix-logo" src="/ventrix-brand-lockup.svg" alt="Ventrix" /> : isRevizoActive ? <RevizoLogo className="project-revizo-logo" /> : <img className="project-logo" src="/logo-soma.png" alt="Soma" />}
            </div>
            <div className="project-nav-buttons" aria-label={t.ui.projectNavigation}>
              <button className="project-nav-button project-nav-button-left" type="button" aria-label={t.ui.previousProject} onClick={() => changeProject(-1)}>
                <span aria-hidden="true" className="project-nav-icon" />
              </button>
              <button className="project-nav-button project-nav-button-right" type="button" aria-label={t.ui.nextProject} onClick={() => changeProject(1)}>
                <span aria-hidden="true" className="project-nav-icon" />
              </button>
            </div>
          </div>

          <div className="project-copy" key={`copy-${activeProjectIndex}`}>
            <h2 className="project-title">
              <span>{projectCopy.lines[0]}</span>
              <span>{projectCopy.lines[1]}{locale === "zh" ? "" : " "}<span className="project-title-script">{projectCopy.script}</span></span>
            </h2>
            <p ref={projectDescriptionRef} id="project-description" className={`project-description${isProjectDescriptionExpanded ? " is-expanded" : ""}`}>{projectCopy.description}</p>
            <button type="button" className="project-description-toggle" aria-expanded={isProjectDescriptionExpanded} aria-controls="project-description" onClick={() => {
              const description = projectDescriptionRef.current;
              if (description) description.style.setProperty("--project-description-full-height", `${description.scrollHeight}px`);
              setIsProjectDescriptionExpanded((expanded) => !expanded);
            }}>{isProjectDescriptionExpanded ? t.ui.readLess : t.ui.readMore}</button>
            <div className="project-tags project-tags-desktop" aria-label={t.ui.projectTools}>
              {projectTags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}
            </div>
          </div>

          <div className="project-deck" key={`deck-${activeProjectIndex}`} aria-label={isCargoActive ? "Cargo Chaos" : isVentrixActive ? "Ventrix" : isRevizoActive ? "Revizo" : t.ui.projectPreview}>
            <div className="project-card-back project-card-back-3" />
            <div className="project-card-back project-card-back-2" />
            <div className="project-card-back project-card-back-1" />
            <div className="project-card-front">
              <div className={`project-image-shell${isCargoActive ? " is-cargo" : isRevizoActive ? " is-revizo" : isVentrixActive ? " is-ventrix" : ""}`}>
                {isCargoActive ? projectSlides.map((source, imageIndex) => <span className={`cargo-slide${imageIndex === activeProjectImageIndex ? " is-active" : ""}`} key={source} aria-hidden={imageIndex !== activeProjectImageIndex}><img className="cargo-slide-foreground" src={source} alt={cargoImageAlts[locale][imageIndex]} /></span>) : projectSlides.map((image, imageIndex) => (
                  <img
                    key={image}
                    src={image}
                    alt={isVentrixActive ? ventrixImageAlts[locale][imageIndex] : isRevizoActive ? revizoImageAlts[locale][imageIndex] : t.project.imageAlts[imageIndex]}
                    className={imageIndex === activeProjectImageIndex ? "is-active" : undefined}
                    aria-hidden={imageIndex === activeProjectImageIndex ? undefined : "true"}
                  />
                ))}
                <div className="project-progress" aria-hidden="true">
                  {projectSlides.map((image, imageIndex) => (
                    <span
                      key={image}
                      className={imageIndex === activeProjectImageIndex ? "is-active" : undefined}
                    />
                  ))}
                </div>
                <a href={projectHref} className="project-details-button project-details-button-mobile"><span>{t.project.details}</span></a>
              </div>
            </div>
          </div>

          <a href={projectHref} className="project-details-button project-details-button-desktop">
            <span>{t.project.details}</span>
          </a>
        </div>
      </section>
      <section id="sobre-mim" className="about-section" aria-label={t.nav.about}>
        <div className="about-grid">
          <div className="about-section-actions" aria-label={t.ui.aboutControls}>
              <span className={`about-section-pill${aboutPillClassName}`}>
                {aboutPillLabel}
              </span>
            <div className="about-menu-wrapper">
              <button
                className="about-menu-button"
                type="button"
                aria-label={t.ui.aboutMenu}
                aria-expanded={isAboutMenuOpen}
                aria-controls="about-menu-dropdown"
                onClick={() => setIsAboutMenuOpen((isOpen) => !isOpen)}
              >
                <span aria-hidden="true" />
              </button>

              <div
                id="about-menu-dropdown"
                className={`about-menu-dropdown${isAboutMenuOpen ? " is-open" : ""}`}
                aria-hidden={!isAboutMenuOpen}
                inert={!isAboutMenuOpen}
              >
                  <button
                    type="button"
                    aria-current={activeAboutView === "sobre-mim" ? "true" : undefined}
                    onClick={() => changeAboutView("sobre-mim")}
                  >
                    {t.about.labels.about}
                  </button>
                <button
                  type="button"
                  aria-current={activeAboutView === "filosofia" ? "true" : undefined}
                  onClick={() => changeAboutView("filosofia")}
                >
                  {t.about.labels.philosophy}
                </button>
                <button
                  type="button"
                  aria-current={activeAboutView === "skills" ? "true" : undefined}
                  onClick={() => changeAboutView("skills")}
                >
                  {t.about.labels.skills}
                </button>
                  <button
                    type="button"
                    aria-current={activeAboutView === "trajetoria" ? "true" : undefined}
                    onClick={() => changeAboutView("trajetoria")}
                  >
                    {t.about.labels.trajectory}
                  </button>
              </div>
            </div>
          </div>

          {activeAboutView === "sobre-mim" ? (
            <>
              <div className={`about-image-card${aboutViewClassName}`}>
                <div className="about-image-inner">
                  <img src="/about-architecture.png" alt={t.ui.aboutImage} />
                </div>
              </div>

              <div className={`about-content${aboutViewClassName}`}>
                <h2 className="about-heading">
                  <span>{t.about.heading[0]}</span>
                  <span>{t.about.heading[1]}{locale === "zh" ? "" : " "}<em>{t.about.heading[2]}</em></span>
                </h2>
                <div className="about-body">
                  {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <img className="about-underline" src="/about-underline.svg" alt="" aria-hidden="true" />
              </div>
            </>
          ) : activeAboutView === "trajetoria" ? (
            <>
              <div className={`trajectory-intro${aboutViewClassName}`}>
                <h2 className="trajectory-heading">{t.about.trajectoryHeading[0]}{locale === "zh" ? "" : " "}<em>{t.about.trajectoryHeading[1]}</em></h2>
                <p className="trajectory-summary">{t.about.trajectorySummary}</p>
                <div className="trajectory-education" aria-label={t.ui.education}>
                  <h3>{t.ui.education}</h3>
                  <a className="trajectory-education-item" href="https://www.uxdesigninstitute.com" target="_blank" rel="noopener noreferrer">
                    <img className="trajectory-education-logo" src="/ux-design-institute-logo.png" alt="" width="108" height="30" />
                    <span>2020</span>
                    <div className="trajectory-education-details"><strong>{t.about.degree1}</strong><small>UX Design Institute of Ireland</small></div>
                  </a>
                  <a className="trajectory-education-item" href="https://www.espm.br" target="_blank" rel="noopener noreferrer">
                    <img className="trajectory-education-logo" src="/espm-logo.png" alt="" width="94" height="30" />
                    <span>2020</span>
                    <div className="trajectory-education-details"><strong>{t.about.degree2}</strong><small>ESPM</small></div>
                  </a>
                </div>
              </div>
              <div className={`trajectory-timeline${aboutViewClassName}`}>
                <ol aria-label={t.ui.experience}>
                  {t.about.career.map((step) => (
                    <li key={step.period}>
                      <span className="trajectory-period">{step.period}</span>
                      <h4>{step.role}</h4>
                      <p className="trajectory-place">{step.place}</p>
                      <p className="trajectory-detail">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          ) : (
            <>
              <div className={`${activeAboutView === "skills" ? "skills-content" : "philosophy-content"}${aboutViewClassName}`}>
                <h2 className={activeAboutView === "skills" ? "skills-heading" : "philosophy-heading"}>
                  <span>{activeAboutView === "skills" ? t.about.skillsHeading[0] : t.about.philosophyHeading[0]}</span>
                  <span>{activeAboutView === "skills" ? t.about.skillsHeading[1] : t.about.philosophyHeading[1]}{locale === "zh" ? "" : " "}<em>{activeAboutView === "skills" ? t.about.skillsHeading[2] : t.about.philosophyHeading[2]}</em></span>
                </h2>
                <div className={activeAboutView === "skills" ? "skills-body" : "philosophy-body"}>
                  {(activeAboutView === "skills" ? t.about.skillsParagraphs : t.about.philosophyParagraphs).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>

              <div className={`${activeAboutView === "skills" ? "skills-toolkit" : "philosophy-image-card"}${aboutViewClassName}`}>
                {activeAboutView === "skills" ? (
                  <div className="skills-tool-groups" aria-label={t.ui.skillTools}>
                    {skillToolGroups.map((group, groupIndex) => (
                      <section className="skills-tool-group" key={group.title}>
                        <h3>{t.about.skillGroups[groupIndex]}</h3>
                        <div className="skills-tool-list">
                          {group.items.map((item) => (
                            <span
                              className={`skills-tool-chip${item.icon ? ` has-icon icon-${item.icon}` : ""}`}
                              key={item.label}
                            >
                              {item.icon ? (
                                <span className="skills-tool-icon" aria-hidden="true">
                                  {skillToolIcons[item.icon]?.endsWith(".svg") ? (
                                      <span
                                        className="skills-tool-svg"
                                      style={{ "--tool-icon": `url(${skillToolIcons[item.icon]})` } as CSSProperties}
                                      />
                                  ) : skillToolIcons[item.icon] ? (
                                    <img src={skillToolIcons[item.icon]} alt="" />
                                  ) : null}
                                </span>
                              ) : null}
                              {t.about.skillLabels[item.label] ?? item.label}
                            </span>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <div className="philosophy-image-inner">
                    <img src="/philosophy-workshop.png" alt={t.ui.philosophyImage} />
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>
      <section id="serviços" className="services-section" aria-labelledby="services-title">
        <div className="services-grid">
          <div className="services-intro">
            <h2 id="services-title" className="services-title">
              <span>{t.services.headline[0]}</span>
              <em>{t.services.headline[1]}</em>
            </h2>
            <div className="services-intro-aside">
              <p className="services-description">{t.services.description}</p>
              <a href="#contato" className="hero-button services-cta"><span>{t.services.cta}</span></a>
            </div>
          </div>
          <ol className="services-list">
            {t.services.cards.map((service, index) => (
              <li className="services-card" key={service.title}>
                <span className="services-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="services-card-main">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <div className="services-capabilities" aria-label={t.services.capabilitiesLabel}>
                  <small>{t.services.capabilitiesLabel}</small>
                  {service.capabilities.map((capability) => <span key={capability}>{capability}</span>)}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="contato" className="contact-section" aria-labelledby="contact-title">
        <div className="contact-content">
          <h2 id="contact-title" className="contact-title">
            <span>{t.contact.lines[0]}</span>
            <span>{t.contact.lines[1]}</span>
            <em>{t.contact.script}</em>
          </h2>
          <p className="contact-description">{t.contact.description}</p>
          <div className="contact-actions" aria-label={t.ui.contactMethods}>
            <a className="contact-action contact-action-email" href="mailto:nicolaslquerci@outlook.com">
              <img src="/contact-email.svg" alt="" width="24" height="24" />
              <span>{t.contact.email}</span>
            </a>
            <a
              className="contact-action contact-action-resume"
              href="/Curriculo_Nicolas_Querci.pdf"
              download="Curriculo_Nicolas_Querci.pdf"
            >
              <img src="/contact-download.svg" alt="" width="24" height="24" />
              <span>{t.contact.resume}</span>
            </a>
            <a
              className="contact-action contact-action-icon"
              href="https://wa.me/5511944487792"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.ui.whatsapp}
            >
              <img src="/contact-whatsapp.svg" alt="" width="24" height="24" />
            </a>
            <a
              className="contact-action contact-action-icon"
              href="https://www.linkedin.com/in/nicolas-querci-2b2972326/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.ui.linkedin}
            >
              <img src="/contact-linkedin.svg" alt="" width="24" height="24" />
            </a>
            <a
              className="contact-action contact-action-icon"
              href="https://github.com/nicolaslquerci-cell"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.ui.github}
            >
              <img src="/contact-github.svg" alt="" width="24" height="24" />
            </a>
          </div>
        </div>
        <div className="contact-footer">
          <div className="contact-divider" />
          <div className="contact-areas" aria-label={t.ui.areas}>
            {t.contact.areas.map((area) => <span key={area}>{area}</span>)}
          </div>
        </div>
      </section>
    </main>
  );
}




























