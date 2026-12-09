document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const revealElements = document.querySelectorAll("[data-reveal]");
  const languageOptions = document.querySelectorAll("[data-lang]");

  const translations = {
    en: {
      pageTitle: "Montserrat Porras | Portfolio",
      navAbout: "About",
      navTechnologies: "Technologies",
      navPortfolio: "Portfolio",
      navContact: "Contact",
      brandName: "Montserrat Porras",
      heroEyebrow: "Systems Analyst & Web Developer",
      heroTitle: "Montserrat Porras",
      heroText: "I build thoughtful digital experiences with clean interfaces, reliable code, and a strong focus on turning ideas into useful products.",
      downloadResume: "Download Resume",
      viewProjects: "View Projects",
      aboutKicker: "About me",
      aboutTitle: "Systems analyst automating with AI, heading into cybersecurity.",
      aboutText: "I am a systems analyst and web developer based in New Zealand. I focus on automating tasks and processes with AI, so that repetitive work takes less time. My goal is to specialize in cybersecurity and build solutions that are not only useful, but also secure.",
      factFrontend: "Web development",
      factBackend: "Automation with AI",
      factData: "Goal: cybersecurity",
      techKicker: "Technology stack",
      techTitle: "My toolkit.",
      techText: "From the interface to the database and deployment.",
      groupLanguages: "Programming Languages",
      groupDeploy: "Deploy & Hosting",
      groupDevTools: "DevOps & Dev Tools",
      groupOrg: "Project Management",
      groupDesign: "Design",
      groupFrontend: "Frontend",
      groupBackend: "Backend",
      groupAI: "AI tools",
      groupDatabase: "Database",
      portfolioKicker: "Portfolio",
      portfolioTitle: "What I have built.",
      portfolioText: "A growing collection of practical web projects and product experiences.",
      projectType: "Full-stack ordering app",
      projectName: "El Pana",
      projectDescription: "Full-stack ordering app for a food business: catalog, cart, delivery cost by neighborhood or distance on a map, orders sent via WhatsApp, and an admin panel to manage products and orders.",
      project2Type: "Full-stack web directory",
      project2Description: "Directory of local shops and services in Córdoba, with typo-tolerant search, a geolocated map and news. Includes a portal for business owners and an admin panel.",
      project3Type: "Website + custom CMS",
      project3Description: "Website for a coaching brand with a custom CMS: the owner manages services, downloadable resources, FAQ, media and SEO from an admin panel, without touching code.",
      project4Type: "Management system",
      inDev: "In development",
      teamProject: "Team project",
      dateAUnClick: "Dec 2026",
      dateVitto: "Dec 2026",
      dateFS: "Jun 2026",
      datePana: "Dec 2025",
      project4Description: "Management system for an industrial machine shop: quotes, work orders and actual vs. planned cost tracking. Modular architecture, automated tests and development assisted by AI agents (Claude Code).",
      project5Type: "Loyalty platform",
      project5Description: "Loyalty platform for La Vitto restaurant: purchases earn points, with levels, monthly missions and reward redemption, and separate panels for customers, cashiers and admins.",
      contactKicker: "Contact",
      contactTitle: "Let's turn ideas into impact.",
      contactText: "I do not just build IT solutions; I craft experiences that matter. From New Zealand, I collaborate across borders, transforming challenges into meaningful digital work.",
      emailMe: "Email me",
      linkedin: "LinkedIn",
      footerRights: "© 2026 Montserrat Porras. All rights reserved."
    },
    es: {
      pageTitle: "Montserrat Porras | Portafolio",
      navAbout: "Sobre mí",
      navTechnologies: "Tecnologías",
      navPortfolio: "Portafolio",
      navContact: "Contacto",
      brandName: "Montserrat Porras",
      heroEyebrow: "Analista en Sistemas & Desarrolladora Web",
      heroTitle: "Montserrat Porras",
      heroText: "Construyo experiencias digitales cuidadas, con interfaces limpias, código confiable y foco en transformar ideas en productos útiles.",
      downloadResume: "Descargar CV",
      viewProjects: "Ver proyectos",
      aboutKicker: "Sobre mí",
      aboutTitle: "Analista en sistemas: automatizo con IA y apunto a la ciberseguridad.",
      aboutText: "Soy analista en sistemas y desarrolladora web radicada en Nueva Zelanda. Me enfoco en automatizar tareas y procesos usando IA, para que el trabajo repetitivo lleve menos tiempo. Mi objetivo es especializarme en ciberseguridad y crear soluciones que no solo sean útiles, sino también seguras.",
      factFrontend: "Desarrollo web",
      factBackend: "Automatización con IA",
      factData: "Objetivo: ciberseguridad",
      techKicker: "Stack tecnológico",
      techTitle: "Mi caja de herramientas.",
      techText: "Desde la interfaz hasta la base de datos y el despliegue.",
      groupLanguages: "Lenguajes de programación",
      groupDeploy: "Deploy y hosting",
      groupDevTools: "DevOps y herramientas de desarrollo",
      groupOrg: "Gestión de proyectos",
      groupDesign: "Diseño",
      groupFrontend: "Frontend",
      groupBackend: "Backend",
      groupAI: "Herramientas de IA",
      groupDatabase: "Bases de datos",
      portfolioKicker: "Portafolio",
      portfolioTitle: "Lo que construí.",
      portfolioText: "Una colección en crecimiento de proyectos web prácticos y experiencias digitales.",
      projectType: "Aplicación full-stack de pedidos",
      projectName: "El Pana",
      projectDescription: "Aplicación full-stack de pedidos para un negocio de comida: catálogo, carrito, envío calculado por barrio o distancia en un mapa, pedido por WhatsApp y panel de administración para gestionar productos y pedidos.",
      project2Type: "Directorio web full-stack",
      project2Description: "Directorio de comercios y servicios locales de Córdoba, con búsqueda tolerante a errores de tipeo, mapa geolocalizado y novedades. Incluye portal para dueños de negocio y panel administrativo.",
      project3Type: "Sitio web + CMS a medida",
      project3Description: "Sitio web para una marca de coaching con CMS a medida: la clienta gestiona servicios, recursos descargables, preguntas frecuentes, medios y SEO desde un panel, sin tocar código.",
      project4Type: "Sistema de gestión",
      inDev: "En desarrollo",
      teamProject: "Proyecto en equipo",
      dateAUnClick: "Dic 2026",
      dateVitto: "Dic 2026",
      dateFS: "Jun 2026",
      datePana: "Dic 2025",
      project4Description: "Sistema de gestión para una tornería industrial: cotizaciones, órdenes de trabajo y control de costos reales vs. planificados. Arquitectura modular, tests automatizados y desarrollo asistido por agentes de IA (Claude Code).",
      project5Type: "Plataforma de fidelización",
      project5Description: "Plataforma de fidelización para La Vitto Comidas y Café: los consumos suman puntos, con niveles, misiones mensuales y canje de recompensas, y paneles para clientes, cajeros y administradores.",
      contactKicker: "Contacto",
      contactTitle: "Convirtamos ideas en impacto.",
      contactText: "No solo desarrollo soluciones IT; creo experiencias que importan. Desde Nueva Zelanda, colaboro sin fronteras para transformar desafíos en trabajo digital con sentido.",
      emailMe: "Escribime",
      linkedin: "LinkedIn",
      footerRights: "© 2026 Montserrat Porras. Todos los derechos reservados."
    },
    pt: {
      pageTitle: "Montserrat Porras | Portfólio",
      navAbout: "Sobre mim",
      navTechnologies: "Tecnologias",
      navPortfolio: "Portfólio",
      navContact: "Contato",
      brandName: "Montserrat Porras",
      heroEyebrow: "Analista de Sistemas & Desenvolvedora Web",
      heroTitle: "Montserrat Porras",
      heroText: "Crio experiências digitais cuidadosas, com interfaces limpas, código confiável e foco em transformar ideias em produtos úteis.",
      downloadResume: "Baixar currículo",
      viewProjects: "Ver projetos",
      aboutKicker: "Sobre mim",
      aboutTitle: "Analista de sistemas: automatizo com IA e miro a cibersegurança.",
      aboutText: "Sou analista de sistemas e desenvolvedora web radicada na Nova Zelândia. Meu foco é automatizar tarefas e processos usando IA, para que o trabalho repetitivo leve menos tempo. Meu objetivo é me especializar em cibersegurança e criar soluções que não sejam apenas úteis, mas também seguras.",
      factFrontend: "Desenvolvimento web",
      factBackend: "Automação com IA",
      factData: "Objetivo: cibersegurança",
      techKicker: "Stack tecnológico",
      techTitle: "Minha caixa de ferramentas.",
      techText: "Da interface ao banco de dados e ao deploy.",
      groupLanguages: "Linguagens de programação",
      groupDeploy: "Deploy e hospedagem",
      groupDevTools: "DevOps e ferramentas de desenvolvimento",
      groupOrg: "Gestão de projetos",
      groupDesign: "Design",
      groupFrontend: "Frontend",
      groupBackend: "Backend",
      groupAI: "Ferramentas de IA",
      groupDatabase: "Bancos de dados",
      portfolioKicker: "Portfólio",
      portfolioTitle: "O que construí.",
      portfolioText: "Uma coleção em crescimento de projetos web práticos e experiências digitais.",
      projectType: "Aplicação full-stack de pedidos",
      projectName: "El Pana",
      projectDescription: "Aplicação full-stack de pedidos para um negócio de comida: catálogo, carrinho, frete calculado por bairro ou distância em um mapa, pedido pelo WhatsApp e painel de administração para gerenciar produtos e pedidos.",
      project2Type: "Diretório web full-stack",
      project2Description: "Diretório de comércios e serviços locais de Córdoba, com busca tolerante a erros de digitação, mapa geolocalizado e novidades. Inclui portal para donos de negócio e painel administrativo.",
      project3Type: "Site + CMS sob medida",
      project3Description: "Site para uma marca de coaching com CMS sob medida: a cliente gerencia serviços, recursos para download, perguntas frequentes, mídia e SEO em um painel, sem mexer em código.",
      project4Type: "Sistema de gestão",
      inDev: "Em desenvolvimento",
      teamProject: "Projeto em equipe",
      dateAUnClick: "Dez 2026",
      dateVitto: "Dez 2026",
      dateFS: "Jun 2026",
      datePana: "Dez 2025",
      project4Description: "Sistema de gestão para uma retífica industrial: cotações, ordens de serviço e controle de custos reais vs. planejados. Arquitetura modular, testes automatizados e desenvolvimento assistido por agentes de IA (Claude Code).",
      project5Type: "Plataforma de fidelidade",
      project5Description: "Plataforma de fidelidade para o restaurante La Vitto: as compras geram pontos, com níveis, missões mensais e resgate de recompensas, e painéis para clientes, caixas e administradores.",
      contactKicker: "Contato",
      contactTitle: "Vamos transformar ideias em impacto.",
      contactText: "Eu não apenas desenvolvo soluções de TI; crio experiências que importam. Da Nova Zelândia, colaboro sem fronteiras para transformar desafios em trabalho digital significativo.",
      emailMe: "Enviar email",
      linkedin: "LinkedIn",
      footerRights: "© 2026 Montserrat Porras. Todos os direitos reservados."
    }
  };

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  const applyLanguage = (language) => {
    const selected = translations[language] || translations.en;

    document.documentElement.lang = language;
    document.title = selected.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (selected[key]) element.textContent = selected[key];
    });

    languageOptions.forEach((option) => {
      option.classList.toggle("is-active", option.dataset.lang === language);
    });

    localStorage.setItem("portfolio-language", language);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  languageOptions.forEach((option) => {
    option.addEventListener("click", () => applyLanguage(option.dataset.lang));
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
  );

  document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
  });

  applyLanguage(localStorage.getItem("portfolio-language") || "en");
});

