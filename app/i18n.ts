export type Locale = "pt" | "en" | "es" | "zh";

type CareerStep = { period: string; role: string; place: string; detail: string };
type Copy = {
  htmlLang: string;
  meta: { title: string; description: string };
  nav: { projects: string; about: string; services: string; contact: string };
  ui: {
    header: string; home: string; navigation: string; selectLanguage: string; openMenu: string; closeMenu: string;
    specialties: string; projects: string; projectNavigation: string;
    previousProject: string; nextProject: string; projectTools: string; readMore: string; readLess: string;
    projectPreview: string; aboutControls: string; aboutMenu: string;
    education: string; experience: string; skillTools: string;
    contactMethods: string; areas: string; whatsapp: string; linkedin: string; github: string;
    aboutImage: string; philosophyImage: string;
  };
  hero: { lines: [string, string]; script: string; description: string; badges: [string, string, string, string] };
  project: { lines: [string, string]; script: string; description: string; details: string; mobile: string; imageAlts: [string, string, string, string] };
  about: {
    labels: { about: string; philosophy: string; skills: string; trajectory: string };
    heading: [string, string, string]; paragraphs: [string, string, string, string];
    philosophyHeading: [string, string, string]; philosophyParagraphs: [string, string, string, string];
    skillsHeading: [string, string, string]; skillsParagraphs: [string, string, string, string];
    skillGroups: [string, string, string, string, string]; skillLabels: Record<string, string>;
    trajectoryHeading: [string, string]; trajectorySummary: string;
    degree1: string; degree2: string; career: [CareerStep, CareerStep, CareerStep, CareerStep];
  };
  services: {
    headline: [string, string]; description: string; cta: string; capabilitiesLabel: string;
    cards: [
      { title: string; description: string; capabilities: [string, string, string, string, string] },
      { title: string; description: string; capabilities: [string, string, string, string, string] },
      { title: string; description: string; capabilities: [string, string, string, string, string] },
    ];
  };
  contact: {
    lines: [string, string]; script: string; description: string;
    email: string; resume: string; areas: [string, string, string, string, string];
  };
};

export const languageOptions: { code: Locale; label: string; lang: string }[] = [
  { code: "pt", label: "Português", lang: "pt-BR" },
  { code: "en", label: "English", lang: "en" },
  { code: "es", label: "Español", lang: "es" },
  { code: "zh", label: "Mandarim", lang: "pt-BR" },
];

export const translations: Record<Locale, Copy> = {
  pt: {
    htmlLang: "pt-BR",
    meta: { title: "Nicolas Querci | Portfólio", description: "Portfólio de Nicolas Querci, designer UX/UI e desenvolvedor front-end." },
    nav: { projects: "Projetos", about: "Sobre mim", services: "Serviços", contact: "Contato" },
    ui: {
      header: "Cabeçalho principal", home: "Página inicial", navigation: "Navegação principal", selectLanguage: "Selecionar idioma", openMenu: "Abrir menu", closeMenu: "Fechar menu",
      specialties: "Especialidades", projects: "Projetos", projectNavigation: "Navegação entre projetos",
      previousProject: "Projeto anterior", nextProject: "Próximo projeto", projectTools: "Ferramentas e métodos usados no projeto", readMore: "Ver mais", readLess: "Ver menos",
      projectPreview: "Prévia visual do projeto Soma", aboutControls: "Controles da seção Sobre mim", aboutMenu: "Abrir navegação Sobre mim",
      education: "Formação em UX", experience: "Experiência profissional", skillTools: "Skills e ferramentas utilizadas",
      contactMethods: "Formas de contato", areas: "Áreas de atuação", whatsapp: "Enviar mensagem pelo WhatsApp",
      linkedin: "Abrir LinkedIn em nova guia", github: "Abrir GitHub em nova guia",
      aboutImage: "Mesa de arquitetura com laptop exibindo interface digital", philosophyImage: "Monitor com quadro de descoberta de produto no Figma",
    },
    hero: {
      lines: ["Transformando", "complexidade em"], script: "experiências simples.",
      description: "Transformo problemas complexos em experiências digitais intuitivas, combinando pesquisa, estratégia de produto e design de interfaces para criar soluções que façam sentido para usuários e negócios.",
      badges: ["Frontend Developer", "Figma & Prototyping", "UX Research & UI Design", "+4 anos de experiência"],
    },
    project: {
      lines: ["Experiência financeira", "compartilhada"], script: "entre casais.",
      description: "Soma é uma experiência de finanças compartilhadas criada para tornar a gestão financeira entre casais mais simples e transparente. A partir de UX Research e análise do comportamento dos usuários, transformei dores relacionadas à divisão de despesas, organização e planejamento em jornadas, fluxos e soluções de produto focadas em colaboração e facilidade de uso.",
      details: "Ver case", mobile: "Mobile",
      imageAlts: ["Tela do aplicativo Soma em um iPhone", "Conversa com o assistente Soma em um iPhone", "Tela inicial do aplicativo Soma em um iPhone", "Notificações do aplicativo Soma em um iPhone"],
    },
    about: {
      labels: { about: "Sobre mim", philosophy: "Filosofia", skills: "Skills & Ferramentas", trajectory: "Trajetória" },
      heading: ["Mudei o meio,", "não o", "propósito."],
      paragraphs: [
        "Minha trajetória no design começou na arquitetura, onde surgiu meu interesse por entender como decisões de projeto influenciam comportamentos, percepções e o bem-estar das pessoas.",
        "Com o tempo, esse interesse ultrapassou os espaços físicos e encontrou no digital uma nova forma de expressão. Foi ainda na arquitetura que comecei a me aproximar de interfaces e a perceber no UX algo que já orientava meu trabalho: entender pessoas antes de projetar soluções.",
        "Hoje, em UX/UI e Product Design, essa experiência se traduz na forma como abordo problemas: buscando compreender o contexto, questionar necessidades, estruturar informações e equilibrar experiência do usuário, objetivos de negócio e viabilidade técnica.",
        "A arquitetura mudou para produtos digitais. A intenção continua a mesma: projetar experiências que façam sentido para quem as utiliza.",
      ],
      philosophyHeading: ["Menos certezas,", "melhores", "perguntas."],
      philosophyParagraphs: [
        "Para mim, Product Design começa antes da interface. Começa entendendo o contexto, questionando premissas e criando clareza sobre qual problema estamos tentando resolver e para quem.",
        "Meu processo combina pesquisa, dados e proximidade com usuários, negócio e tecnologia. Não trato métodos como uma sequência rígida de etapas: escolho ferramentas e nível de profundidade de acordo com o problema, as evidências disponíveis e o momento do produto. O processo deve servir à decisão, não o contrário.",
        "Nas dinâmicas, enxergo meu papel menos como alguém que conduz uma reunião e mais como um facilitador de decisões. Estruturo discussões, torno diferentes perspectivas visíveis, separo opiniões de evidências e ajudo o time a transformar incertezas em hipóteses que possam ser priorizadas, prototipadas e validadas.",
        "No fim, meu objetivo não é defender uma interface. É construir, junto ao time, a melhor decisão possível naquele contexto equilibrando necessidades reais dos usuários, objetivos do negócio e viabilidade técnica.",
      ],
      skillsHeading: ["Ferramentas mudam,", "O processo", "evolui."],
      skillsParagraphs: [
        "Uso ferramentas como parte do processo, não como o processo em si. Do Figma à análise de métricas, escolho recursos de acordo com o problema, o estágio do produto e o tipo de evidência necessária para avançar.",
        "No Figma, estruturo desde explorações e protótipos até interfaces prontas para desenvolvimento. Trabalho com Design Systems, componentes, variantes e Design Tokens para construir experiências consistentes, escaláveis e mais próximas da implementação.",
        "Com testes de usabilidade, valido hipóteses e identifico pontos de fricção antes e depois de uma solução chegar ao produto. Já dados e métricas ajudam a entender o impacto das decisões, acompanhar comportamentos e encontrar novas oportunidades de melhoria.",
        "Mais do que dominar ferramentas, busco conectá-las em um processo contínuo de entender, construir, validar e aprender.",
      ],
      skillGroups: ["UX Research & Teste de Usabilidade", "Design & Prototipação", "Systems & Handoff", "Dados & Otimização", "Front-end & Tecnologia"],
      skillLabels: {},
      trajectoryHeading: ["Da arquitetura ao", "digital."],
      trajectorySummary: "Comecei criando experiências para espaços físicos. Hoje, aplico essa mesma atenção às pessoas em produtos digitais, unindo pesquisa, design de interfaces e front-end.",
      degree1: "UX Design & UX Research", degree2: "UX/UI Design e Figma",
      career: [
        { period: "2022 — atual", role: "UX/UI Designer & Front-end Developer", place: "ASAP Codes · São José dos Campos", detail: "Design de interfaces e desenvolvimento front-end, conectando experiência do usuário e implementação." },
        { period: "2020 — 2022", role: "UX/UI Designer & Front-end Developer", place: "Freelance · Brasil", detail: "Soluções digitais para diferentes clientes, da descoberta de necessidades à interface e implementação." },
        { period: "2016 — 2020", role: "Arquiteto & Designer 3D", place: "Salles Arquitetura & Design · São Paulo", detail: "Projetos técnicos, documentação, orçamentos e modelagem 3D orientados por requisitos de projeto." },
        { period: "2014 — 2016", role: "Designer de Arquitetura 3D", place: "Modellare Archviz · Brasil", detail: "Modelagem e visualização de projetos residenciais e comerciais para apresentação e venda." },
      ],
    },
    services: {
      headline: ["Do problema à", "experiência."],
      description: "Atuo da descoberta à implementação, conectando necessidades das pessoas, objetivos do negócio e viabilidade técnica. O foco é criar produtos claros, úteis e possíveis de construir.",
      cta: "Vamos conversar", capabilitiesLabel: "O que posso entregar",
      cards: [
        { title: "Descoberta & estratégia", description: "Investigo o contexto, ouço usuários e organizo evidências para definir o problema certo e priorizar oportunidades.", capabilities: ["Pesquisa com usuários", "Jornadas e fluxos", "Arquitetura da informação", "Análise de comportamento", "Priorização de oportunidades"] },
        { title: "Design de produto & UI", description: "Transformo hipóteses em fluxos, protótipos e interfaces; testo o que funciona antes de escalar.", capabilities: ["Prototipação", "Testes de usabilidade", "Design Systems", "Componentes e variantes", "Design Tokens"] },
        { title: "Front-end & implementação", description: "Aproximo design e engenharia com componentes consistentes e interfaces responsivas, cuidando da experiência até a entrega.", capabilities: ["React e CSS", "Componentes React", "Handoff para desenvolvimento", "HTML e JavaScript", "Interfaces responsivas"] },
      ],
    },
    contact: {
      lines: ["Vamos transformar", "uma ideia em uma"], script: "experiência?",
      description: "Se você tem um produto para estruturar, uma interface para evoluir ou uma jornada que precisa fazer mais sentido para pessoas e negócios, vamos conversar.",
      email: "Envie um e-mail", resume: "Currículo", areas: ["UX/UI Design", "UX Research", "Product Design", "Design Systems", "Front-end"],
    },
  },
  en: {
    htmlLang: "en",
    meta: { title: "Nicolas Querci | Portfolio", description: "Portfolio of Nicolas Querci, UX/UI designer and front-end developer." },
    nav: { projects: "Projects", about: "About me", services: "Services", contact: "Contact" },
    ui: {
      header: "Main header", home: "Home", navigation: "Main navigation", selectLanguage: "Select language", openMenu: "Open menu", closeMenu: "Close menu",
      specialties: "Specialties", projects: "Projects", projectNavigation: "Project navigation",
      previousProject: "Previous project", nextProject: "Next project", projectTools: "Tools and methods used in this project", readMore: "Read more", readLess: "Read less",
      projectPreview: "Soma project preview", aboutControls: "About me controls", aboutMenu: "Open About me navigation",
      education: "UX education", experience: "Professional experience", skillTools: "Skills and tools used",
      contactMethods: "Contact options", areas: "Areas of expertise", whatsapp: "Send a WhatsApp message",
      linkedin: "Open LinkedIn in a new tab", github: "Open GitHub in a new tab",
      aboutImage: "Architecture desk with a laptop showing a digital interface", philosophyImage: "Monitor showing a product discovery board in Figma",
    },
    hero: {
      lines: ["Turning", "complexity into"], script: "simple experiences.",
      description: "I turn complex problems into intuitive digital experiences, combining research, product strategy, and interface design to create solutions that make sense for users and businesses.",
      badges: ["Frontend Developer", "Figma & Prototyping", "UX Research & UI Design", "4+ years of experience"],
    },
    project: {
      lines: ["A shared financial", "experience"], script: "for couples.",
      description: "Soma is a shared finance experience designed to make managing money as a couple simpler and more transparent. Through UX research and analysis of user behavior, I turned challenges around splitting expenses, organization, and planning into journeys, flows, and product solutions focused on collaboration and ease of use.",
      details: "View case", mobile: "Mobile",
      imageAlts: ["Soma app screen on an iPhone", "Conversation with the Soma assistant on an iPhone", "Soma app home screen on an iPhone", "Soma app notifications on an iPhone"],
    },
    about: {
      labels: { about: "About me", philosophy: "Philosophy", skills: "Skills & Tools", trajectory: "Journey" },
      heading: ["I changed the medium,", "not the", "purpose."],
      paragraphs: [
        "My design journey began in architecture, where I became interested in how design decisions shape behavior, perception, and people's well-being.",
        "Over time, that interest moved beyond physical spaces and found a new form in digital products. Architecture was also where I first approached interfaces and recognized in UX something that had always guided my work: understanding people before designing solutions.",
        "Today, in UX/UI and Product Design, that experience shapes how I approach problems: understanding context, questioning needs, structuring information, and balancing user experience, business goals, and technical feasibility.",
        "The medium changed from architecture to digital products. The intention remains the same: to design experiences that make sense to the people who use them.",
      ],
      philosophyHeading: ["Fewer assumptions,", "better", "questions."],
      philosophyParagraphs: [
        "For me, Product Design starts before the interface. It starts by understanding the context, challenging assumptions, and clarifying which problem we are solving and for whom.",
        "My process combines research, data, and close collaboration with users, business, and technology teams. I don't treat methods as a rigid sequence: I choose tools and depth according to the problem, available evidence, and stage of the product. The process should support decisions, not the other way around.",
        "In workshops, I see my role less as running a meeting and more as helping teams make decisions. I structure discussions, make different perspectives visible, separate opinions from evidence, and help turn uncertainty into hypotheses that can be prioritized, prototyped, and tested.",
        "Ultimately, my goal is not to defend an interface. It is to help the team make the best possible decision for the context, balancing real user needs, business goals, and technical feasibility.",
      ],
      skillsHeading: ["Tools change,", "the process", "evolves."],
      skillsParagraphs: [
        "I use tools as part of the process, not as the process itself. From Figma to metrics analysis, I choose resources based on the problem, the product stage, and the evidence needed to move forward.",
        "In Figma, I take work from exploration and prototypes to development-ready interfaces. I work with design systems, components, variants, and design tokens to build consistent, scalable experiences that are easier to implement.",
        "With usability tests, I validate hypotheses and identify friction before and after a solution reaches the product. Data and metrics help me understand the impact of decisions, observe behavior, and find new opportunities to improve.",
        "Beyond knowing tools, I aim to connect them in a continuous process of understanding, building, validating, and learning.",
      ],
      skillGroups: ["UX Research & Usability Testing", "Design & Prototyping", "Systems & Handoff", "Data & Optimization", "Front-end & Technology"],
      skillLabels: { "Componentes": "Components", "Variáveis": "Variables", "Métricas de Produto": "Product Metrics", "Análise de Comportamento": "Behavior Analysis" },
      trajectoryHeading: ["From architecture to", "digital."],
      trajectorySummary: "I began by creating experiences for physical spaces. Today, I bring the same attention to people into digital products, combining research, interface design, and front-end development.",
      degree1: "UX Design & UX Research", degree2: "UX/UI Design and Figma",
      career: [
        { period: "2022 — present", role: "UX/UI Designer & Front-end Developer", place: "ASAP Codes · São José dos Campos", detail: "Interface design and front-end development, connecting user experience with implementation." },
        { period: "2020 — 2022", role: "UX/UI Designer & Front-end Developer", place: "Freelance · Brazil", detail: "Digital solutions for different clients, from discovering needs to designing interfaces and implementing them." },
        { period: "2016 — 2020", role: "Architect & 3D Designer", place: "Salles Arquitetura & Design · São Paulo", detail: "Technical projects, documentation, budgets, and 3D modeling guided by project requirements." },
        { period: "2014 — 2016", role: "3D Architectural Designer", place: "Modellare Archviz · Brazil", detail: "Modeling and visualization of residential and commercial projects for presentations and sales." },
      ],
    },
    services: {
      headline: ["From problems to", "experiences."],
      description: "I work from discovery through implementation, connecting people's needs, business goals, and technical feasibility. The goal is to create products that are clear, useful, and practical to build.",
      cta: "Let's talk", capabilitiesLabel: "What I can deliver",
      cards: [
        { title: "Discovery & strategy", description: "I explore the context, listen to users, and organize evidence to define the right problem and prioritize opportunities.", capabilities: ["User research", "Journeys and flows", "Information architecture", "Behavior analysis", "Opportunity prioritization"] },
        { title: "Product design & UI", description: "I turn hypotheses into flows, prototypes, and interfaces, testing what works before scaling it.", capabilities: ["Prototyping", "Usability testing", "Design systems", "Components and variants", "Design tokens"] },
        { title: "Front-end & implementation", description: "I bring design and engineering closer with consistent components and responsive interfaces, carrying the experience through to delivery.", capabilities: ["React and CSS", "React components", "Developer handoff", "HTML and JavaScript", "Responsive interfaces"] },
      ],
    },
    contact: {
      lines: ["Let's turn", "an idea into an"], script: "experience?",
      description: "If you have a product to shape, an interface to improve, or a journey that needs to make more sense for people and businesses, let's talk.",
      email: "Send an email", resume: "Resume", areas: ["UX/UI Design", "UX Research", "Product Design", "Design Systems", "Front-end"],
    },
  },
  es: {
    htmlLang: "es",
    meta: { title: "Nicolas Querci | Portafolio", description: "Portafolio de Nicolas Querci, diseñador UX/UI y desarrollador front-end." },
    nav: { projects: "Proyectos", about: "Sobre mí", services: "Servicios", contact: "Contacto" },
    ui: {
      header: "Encabezado principal", home: "Inicio", navigation: "Navegación principal", selectLanguage: "Seleccionar idioma", openMenu: "Abrir menú", closeMenu: "Cerrar menú",
      specialties: "Especialidades", projects: "Proyectos", projectNavigation: "Navegación entre proyectos",
      previousProject: "Proyecto anterior", nextProject: "Proyecto siguiente", projectTools: "Herramientas y métodos del proyecto", readMore: "Ver más", readLess: "Ver menos",
      projectPreview: "Vista previa del proyecto Soma", aboutControls: "Controles de Sobre mí", aboutMenu: "Abrir navegación de Sobre mí",
      education: "Formación en UX", experience: "Experiencia profesional", skillTools: "Habilidades y herramientas utilizadas",
      contactMethods: "Opciones de contacto", areas: "Áreas de trabajo", whatsapp: "Enviar un mensaje por WhatsApp",
      linkedin: "Abrir LinkedIn en una pestaña nueva", github: "Abrir GitHub en una pestaña nueva",
      aboutImage: "Mesa de arquitectura con un portátil que muestra una interfaz digital", philosophyImage: "Monitor con un tablero de descubrimiento de producto en Figma",
    },
    hero: {
      lines: ["Transformando", "la complejidad en"], script: "experiencias simples.",
      description: "Transformo problemas complejos en experiencias digitales intuitivas, combinando investigación, estrategia de producto y diseño de interfaces para crear soluciones que tengan sentido para las personas y los negocios.",
      badges: ["Desarrollador front-end", "Figma y prototipado", "Investigación UX y diseño UI", "Más de 4 años de experiencia"],
    },
    project: {
      lines: ["Una experiencia financiera", "compartida"], script: "en pareja.",
      description: "Soma es una experiencia de finanzas compartidas creada para hacer que la gestión del dinero en pareja sea más simple y transparente. A partir de la investigación UX y el análisis del comportamiento de los usuarios, convertí dificultades relacionadas con el reparto de gastos, la organización y la planificación en recorridos, flujos y soluciones de producto centradas en la colaboración y la facilidad de uso.",
      details: "Ver caso", mobile: "Móvil",
      imageAlts: ["Pantalla de Soma en un iPhone", "Conversación con el asistente de Soma en un iPhone", "Pantalla de inicio de Soma en un iPhone", "Notificaciones de Soma en un iPhone"],
    },
    about: {
      labels: { about: "Sobre mí", philosophy: "Filosofía", skills: "Habilidades y herramientas", trajectory: "Trayectoria" },
      heading: ["Cambié el medio,", "no el", "propósito."],
      paragraphs: [
        "Mi trayectoria en el diseño comenzó en la arquitectura, donde nació mi interés por comprender cómo las decisiones de diseño influyen en el comportamiento, las percepciones y el bienestar de las personas.",
        "Con el tiempo, ese interés fue más allá de los espacios físicos y encontró en lo digital una nueva forma de expresión. En arquitectura también empecé a acercarme a las interfaces y a reconocer en UX algo que ya guiaba mi trabajo: comprender a las personas antes de diseñar soluciones.",
        "Hoy, en UX/UI y Product Design, esa experiencia define mi forma de abordar los problemas: comprender el contexto, cuestionar necesidades, estructurar información y equilibrar la experiencia del usuario, los objetivos de negocio y la viabilidad técnica.",
        "Pasé de la arquitectura a los productos digitales. La intención sigue siendo la misma: diseñar experiencias que tengan sentido para quienes las utilizan.",
      ],
      philosophyHeading: ["Menos certezas,", "mejores", "preguntas."],
      philosophyParagraphs: [
        "Para mí, Product Design empieza antes de la interfaz. Empieza por entender el contexto, cuestionar supuestos y aclarar qué problema intentamos resolver y para quién.",
        "Mi proceso combina investigación, datos y cercanía con usuarios, negocio y tecnología. No trato los métodos como una secuencia rígida: elijo herramientas y profundidad según el problema, la evidencia disponible y la etapa del producto. El proceso debe ayudar a decidir, no al revés.",
        "En los talleres, veo mi papel menos como el de dirigir una reunión y más como el de facilitar decisiones. Estructuro conversaciones, hago visibles distintas perspectivas, separo opiniones de evidencias y ayudo al equipo a convertir la incertidumbre en hipótesis que puedan priorizarse, prototiparse y validarse.",
        "Al final, mi objetivo no es defender una interfaz. Es construir con el equipo la mejor decisión posible en ese contexto, equilibrando las necesidades reales de los usuarios, los objetivos de negocio y la viabilidad técnica.",
      ],
      skillsHeading: ["Las herramientas cambian,", "el proceso", "evoluciona."],
      skillsParagraphs: [
        "Uso las herramientas como parte del proceso, no como el proceso en sí. De Figma al análisis de métricas, elijo recursos según el problema, la etapa del producto y la evidencia necesaria para avanzar.",
        "En Figma, estructuro desde exploraciones y prototipos hasta interfaces listas para desarrollo. Trabajo con sistemas de diseño, componentes, variantes y tokens para crear experiencias consistentes, escalables y más fáciles de implementar.",
        "Con pruebas de usabilidad, valido hipótesis e identifico fricciones antes y después de que una solución llegue al producto. Los datos y las métricas me ayudan a entender el impacto de las decisiones, observar comportamientos y detectar oportunidades de mejora.",
        "Más que dominar herramientas, busco conectarlas en un proceso continuo de comprender, construir, validar y aprender.",
      ],
      skillGroups: ["Investigación UX y pruebas de usabilidad", "Diseño y prototipado", "Sistemas y entrega", "Datos y optimización", "Front-end y tecnología"],
      skillLabels: { "Componentes": "Componentes", "Variáveis": "Variables", "Métricas de Produto": "Métricas de producto", "Análise de Comportamento": "Análisis de comportamiento", "Design Systems": "Sistemas de diseño", "Design Tokens": "Tokens de diseño", "Dev Handoff": "Entrega a desarrollo" },
      trajectoryHeading: ["De la arquitectura a lo", "digital."],
      trajectorySummary: "Comencé creando experiencias para espacios físicos. Hoy llevo esa misma atención a las personas a productos digitales, uniendo investigación, diseño de interfaces y desarrollo front-end.",
      degree1: "UX Design y UX Research", degree2: "Diseño UX/UI y Figma",
      career: [
        { period: "2022 — actualidad", role: "Diseñador UX/UI y desarrollador front-end", place: "ASAP Codes · São José dos Campos", detail: "Diseño de interfaces y desarrollo front-end, conectando la experiencia del usuario con la implementación." },
        { period: "2020 — 2022", role: "Diseñador UX/UI y desarrollador front-end", place: "Freelance · Brasil", detail: "Soluciones digitales para distintos clientes, desde el descubrimiento de necesidades hasta las interfaces y su implementación." },
        { period: "2016 — 2020", role: "Arquitecto y diseñador 3D", place: "Salles Arquitetura & Design · São Paulo", detail: "Proyectos técnicos, documentación, presupuestos y modelado 3D según los requisitos del proyecto." },
        { period: "2014 — 2016", role: "Diseñador de arquitectura 3D", place: "Modellare Archviz · Brasil", detail: "Modelado y visualización de proyectos residenciales y comerciales para presentaciones y ventas." },
      ],
    },
    services: {
      headline: ["Del problema a la", "experiencia."],
      description: "Trabajo desde el descubrimiento hasta la implementación, conectando las necesidades de las personas, los objetivos del negocio y la viabilidad técnica. Busco crear productos claros, útiles y posibles de construir.",
      cta: "Hablemos", capabilitiesLabel: "Qué puedo aportar",
      cards: [
        { title: "Descubrimiento y estrategia", description: "Investigo el contexto, escucho a los usuarios y organizo la evidencia para definir el problema adecuado y priorizar oportunidades.", capabilities: ["Investigación con usuarios", "Recorridos y flujos", "Arquitectura de información", "Análisis del comportamiento", "Priorización de oportunidades"] },
        { title: "Diseño de producto e interfaces", description: "Convierto hipótesis en flujos, prototipos e interfaces, y valido qué funciona antes de escalar.", capabilities: ["Prototipado", "Pruebas de usabilidad", "Sistemas de diseño", "Componentes y variantes", "Design tokens"] },
        { title: "Front-end e implementación", description: "Acerco diseño e ingeniería con componentes consistentes e interfaces responsivas, cuidando la experiencia hasta la entrega.", capabilities: ["React y CSS", "Componentes React", "Entrega a desarrollo", "HTML y JavaScript", "Interfaces responsivas"] },
      ],
    },
    contact: {
      lines: ["Transformemos", "una idea en una"], script: "experiencia?",
      description: "Si tienes un producto que definir, una interfaz que mejorar o un recorrido que debería tener más sentido para las personas y los negocios, hablemos.",
      email: "Enviar un correo", resume: "Currículum", areas: ["Diseño UX/UI", "Investigación UX", "Diseño de producto", "Sistemas de diseño", "Front-end"],
    },
  },
  zh: {
    htmlLang: "zh-CN",
    meta: { title: "Nicolas Querci | 作品集", description: "Nicolas Querci 的作品集，展示用户体验、界面设计与前端开发项目。" },
    nav: { projects: "项目", about: "关于我", services: "服务", contact: "联系" },
    ui: {
      header: "主导航栏", home: "返回首页", navigation: "主导航", selectLanguage: "选择语言", openMenu: "打开菜单", closeMenu: "关闭菜单",
      specialties: "专业领域", projects: "项目", projectNavigation: "项目导航",
      previousProject: "上一个项目", nextProject: "下一个项目", projectTools: "项目使用的工具与方法", readMore: "查看更多", readLess: "收起",
      projectPreview: "Soma 项目预览", aboutControls: "关于我页面导航", aboutMenu: "打开关于我导航",
      education: "UX 教育经历", experience: "职业经历", skillTools: "使用的技能与工具",
      contactMethods: "联系方式", areas: "专业领域", whatsapp: "通过 WhatsApp 发送消息",
      linkedin: "在新标签页打开 LinkedIn", github: "在新标签页打开 GitHub",
      aboutImage: "建筑设计工作台，笔记本电脑显示数字界面", philosophyImage: "显示 Figma 产品探索看板的显示器",
    },
    hero: {
      lines: ["化繁为简，", "让数字产品"], script: "更易于使用。",
      description: "我将复杂问题转化为直观的数字体验，结合用户研究、产品策略与界面设计，创造同时满足用户需求和业务目标的解决方案。",
      badges: ["前端开发", "Figma 与原型设计", "用户研究与界面设计", "4 年以上经验"],
    },
    project: {
      lines: ["为伴侣打造的", "共享财务"], script: "体验。",
      description: "Soma 是一款让伴侣之间的财务管理更加简单、透明的共享财务产品。通过用户研究和行为分析，我将费用分摊、日常整理与财务规划中的痛点转化为用户旅程、交互流程和产品方案，重点提升协作与易用性。",
      details: "查看案例", mobile: "移动端",
      imageAlts: ["iPhone 上的 Soma 应用界面", "iPhone 上与 Soma 助手的对话", "iPhone 上的 Soma 应用首页", "iPhone 上的 Soma 应用通知"],
    },
    about: {
      labels: { about: "关于我", philosophy: "设计理念", skills: "技能与工具", trajectory: "职业历程" },
      heading: ["改变的是媒介，", "不变的是", "初心。"],
      paragraphs: [
        "我的设计之路始于建筑。在那里，我开始关注设计决策如何影响人的行为、感受与生活体验。",
        "后来，这份兴趣从实体空间延伸到了数字世界。在建筑设计工作中，我逐渐接触界面，并在用户体验设计中发现了自己一直坚持的原则：先理解人，再设计解决方案。",
        "如今从事 UX/UI 与产品设计时，我仍以这种方式解决问题：理解背景、质疑需求、组织信息，并在用户体验、业务目标与技术可行性之间找到平衡。",
        "设计对象从建筑转向了数字产品，但初衷始终如一：为使用它的人创造有意义的体验。",
      ],
      philosophyHeading: ["少一些定论，", "多一些", "好问题。"],
      philosophyParagraphs: [
        "在我看来，产品设计始于界面之前。我们要先理解背景、检验假设，并弄清要为谁解决什么问题。",
        "我的流程结合研究、数据，以及与用户、业务和技术团队的紧密合作。我不会机械地套用固定方法，而是根据问题、现有证据和产品阶段选择合适的工具与深度。流程应服务于决策，而非相反。",
        "在工作坊中，我更希望帮助团队做出决策，而不只是主持会议。我组织讨论、呈现不同观点、区分意见和证据，并帮助团队把不确定性转化为可排序、可制作原型和可验证的假设。",
        "最终，我的目标不是捍卫某个界面，而是与团队一起在真实用户需求、业务目标和技术可行性之间作出最合适的决定。",
      ],
      skillsHeading: ["工具会变，", "设计流程", "持续进化。"],
      skillsParagraphs: [
        "工具是流程的一部分，而不是流程本身。从 Figma 到数据分析，我会根据问题、产品阶段和所需证据选择合适的方法。",
        "在 Figma 中，我从探索和原型逐步推进到可交付开发的界面。我使用设计系统、组件、变体和设计令牌，构建一致、可扩展且易于实现的体验。",
        "通过可用性测试，我在方案上线前后验证假设、发现阻碍。数据和指标则帮助我理解决策的影响、观察行为并发现改进机会。",
        "比起掌握单一工具，我更重视将工具连接成理解、构建、验证和学习的持续过程。",
      ],
      skillGroups: ["用户研究与可用性测试", "设计与原型", "设计系统与交付", "数据与优化", "前端与技术"],
      skillLabels: { "Componentes": "组件", "Variáveis": "变量", "Métricas de Produto": "产品指标", "Análise de Comportamento": "行为分析", "Design Systems": "设计系统", "Design Tokens": "设计令牌", "Dev Handoff": "开发交付" },
      trajectoryHeading: ["从建筑设计走向", "数字产品。"],
      trajectorySummary: "我最初为实体空间设计体验。如今，我将同样以人为本的关注带入数字产品，结合研究、界面设计和前端开发。",
      degree1: "UX 设计与用户研究", degree2: "UX/UI 设计与 Figma",
      career: [
        { period: "2022 年 — 至今", role: "UX/UI 设计师兼前端开发工程师", place: "ASAP Codes · 圣若泽杜斯坎普斯", detail: "负责界面设计与前端开发，连接用户体验和技术实现。" },
        { period: "2020 — 2022 年", role: "UX/UI 设计师兼前端开发工程师", place: "自由职业 · 巴西", detail: "为不同客户开发数字解决方案，覆盖需求发现、界面设计与前端实现。" },
        { period: "2016 — 2020 年", role: "建筑师兼 3D 设计师", place: "Salles Arquitetura & Design · 圣保罗", detail: "围绕项目需求开展技术设计、文档编制、预算和 3D 建模。" },
        { period: "2014 — 2016 年", role: "3D 建筑设计师", place: "Modellare Archviz · 巴西", detail: "制作住宅和商业项目的 3D 模型与可视化方案，用于展示和销售。" },
      ],
    },
    services: {
      headline: ["从问题出发，", "走向体验。"],
      description: "我从需求探索到落地实现全程参与，将用户需求、业务目标与技术可行性连接起来，打造清晰、实用且可实现的数字产品。",
      cta: "聊聊项目", capabilitiesLabel: "可提供的服务",
      cards: [
        { title: "探索与策略", description: "研究项目背景、倾听用户并整理证据，明确真正需要解决的问题，确定机会优先级。", capabilities: ["用户研究", "用户旅程与流程", "信息架构", "行为分析", "机会优先级排序"] },
        { title: "产品与界面设计", description: "将假设转化为流程、原型和界面，并在扩展方案之前验证效果。", capabilities: ["原型设计", "可用性测试", "设计系统", "组件与变体", "设计令牌"] },
        { title: "前端与实现", description: "通过一致的组件和响应式界面衔接设计与开发，持续关注最终交付的使用体验。", capabilities: ["React 与 CSS", "React 组件", "开发交接", "HTML 与 JavaScript", "响应式界面"] },
      ],
    },
    contact: {
      lines: ["让我们把想法", "变成更好的"], script: "体验。",
      description: "无论你想规划新产品、改进界面，还是优化用户旅程，欢迎与我交流，一起打造更符合用户与业务需求的体验。",
      email: "发送邮件", resume: "下载简历", areas: ["UX/UI 设计", "用户研究", "产品设计", "设计系统", "前端开发"],
    },
  },
};
