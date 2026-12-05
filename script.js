const TRANSLATIONS = {
  en: {
    nav_work: "Case Studies",
    nav_exp: "Experience",
    nav_skills: "Capabilities",
    nav_creds: "Credentials",
    nav_contact: "Contact",
    nav_cv: "Download CV",
    hero_role: "Marketing & Business Data Analyst • AI Workflow Automation",
    hero_badge: "Open to Remote Roles • Available Worldwide",
    hero_title: 'Turning Marketing, Product & E-Commerce Data into <span class="accent-text">Automated Decisions</span>.',
    hero_subtitle: 'Marketing & Business Data Analyst with <strong>5+ years of quantitative experience</strong> across e-commerce operations and scientific research (M.Sc.). I combine <strong>SQL, Python, Tableau, and Power BI</strong> with custom <strong>AI agents</strong> to cut manual reporting time by 50% and drive measurable commercial impact.',
    hero_cta_work: "Explore Case Studies",
    hero_cta_cv: "Download CV (PDF)",
    panel_title: "impact_snapshot.analytics",
    kpi_1: "Reporting & research time saved via AI agents & Python/R pipelines",
    kpi_2: "Paid media channels tracked (Meta, Google, TikTok & ChatGPT Ads)",
    kpi_3_val: "5+ yrs",
    kpi_3: "Quantitative analytics across e-commerce marketing & M.Sc. research",
    kpi_4: "Proteins modeled with CVAE deep learning (peer-reviewed, Nov 2025)",
    work_eyebrow: "SELECTED WORK",
    work_title: "Featured Case Studies & Applied Projects",
    work_lead: "Curated systems, business analytics workflows, and peer-reviewed machine learning work focused on measurable outcomes.",
    filter_all: "All",
    filter_mkt: "Marketing & AI",
    filter_ml: "Deep Learning & Science",
    filter_bi: "BI & Visualization",
    cs1_tag: "AI Automation • Production",
    cs1_metric: "-50% Reporting Time",
    cs1_title: "AI Agents for Competitive Intelligence & Automated Reporting",
    cs1_desc: "Engineered end-to-end automation workflows across 4 e-commerce verticals (Travel, Grocery/Market, Appliances/Shipping, and Mobile Top-ups)—building the core Python/R extraction, web scraping, filtering, and validation logic first, then training and configuring AI agents to assemble recurring executive decks, spreadsheets, and summaries.",
    cs1_impact: "Cut manual reporting and competitive benchmarking effort by 50%, accelerating weekly pricing and promotional decisions.",
    cs2_tag: "Marketing & Product Analytics",
    cs2_metric: "4 Ad Channels • 4 Verticals",
    cs2_title: "Multi-Channel Paid Media, Sales & In-App Behavior Analytics",
    cs2_desc: "Designed executive Tableau dashboards and SQL analytical pipelines uniting paid acquisition performance (Meta Ads, Google Ads, TikTok Ads, ChatGPT Ads) with company-wide revenue trends, in-app user interactions, customer search behavior, and marketing communication engagement.",
    cs2_impact: "Unified marketing and product visibility across all business lines to identify conversion bottlenecks and optimize ad spend allocation.",
    cs3_tag: "Peer-Reviewed Paper • Open Source",
    cs3_title: "GT_CVAE: Deep Learning Classification of Fungal Glycosyltransferases",
    cs3_desc: 'Sole developer of the Convolutional Variational Autoencoder (<code>CVAE.py</code>) compressing AlphaFold 3D structural predictions and biochemical descriptors into latent spaces, paired with K-Means clustering and supervised classifiers across 3,340 enzymes from 88 species.',
    cs3_impact: "Published as first author in <em>Fungal Genetics and Biology</em> (Nov 2025), outperforming traditional sequence-only classification.",
    cs4_tag: "Workflow Automation • Bioinformatics",
    cs4_title: "High-Throughput AlphaFold2 / ColabFold Batch Pipeline",
    cs4_desc: "Engineered an automated multi-file execution loop and configuration protocol to run large-scale protein 3D structure predictions reliably inside cloud notebooks without manual intervention.",
    cs5_tag: "Interactive Data Visualization",
    cs5_title: "Interactive Sunburst Visualization for Metagenomic Data",
    cs5_desc: "Built an interactive hierarchical sunburst visualization pipeline in R to explore multi-level taxonomic abundances and communicate complex biological distributions to non-technical stakeholders.",
    cs6_tag: "Interactive BI Dashboard",
    cs6_title: "Commercial Profitability & Regional KPI Dashboard (Tableau)",
    cs6_desc: "Interactive executive dashboard combining regional profitability maps, category margin dispersion, and time-series revenue trends designed for fast drill-down analysis by commercial leadership.",
    impact_label: "Business Impact:",
    outcome_label: "Research Outcome:",
    cs_internal: "Commercial System (Cuballama)",
    view_repo: "View Repository ↗",
    view_project: "View Project ↗",
    view_dash: "Live Dashboard ↗",
    more_work_text: "Want to browse additional R, Python, and SQL notebooks and experiments?",
    more_work_cta: "Explore full GitHub profile ↗",
    exp_eyebrow: "CAREER TRACK",
    exp_title: "Professional Experience",
    exp1_date: "Feb 2025 – Present",
    exp1_role: "Data Analyst — Marketing & Commercial Operations",
    exp1_b1: "Built executive Tableau dashboards and SQL weekly/monthly reports covering company-wide sales and paid media performance (Meta, Google, TikTok, ChatGPT Ads) across Travel, Grocery/Market, Appliances/Shipping, and Mobile Top-ups.",
    exp1_b2: "Implemented core Python/R workflows and trained/configured AI agents on top of them for web scraping, data unification, filtering, competitive benchmarking, and automated report assembly—cutting execution time by 50%.",
    exp1_b3: "Analyzed in-app user interactions, search behavior, and marketing campaign engagement to identify conversion drivers and inform commercial strategy.",
    exp2_date: "Jul 2022 – Jul 2024",
    exp2_org: "CICY (Mexico)",
    exp2_role: "Data Scientist (M.Sc. Research)",
    exp2_b1: "Designed Python ETL pipelines to preprocess and validate 3,340+ protein sequences and AlphaFold 3D structural datasets across 88 species.",
    exp2_b2: "Implemented a Convolutional Variational Autoencoder (CVAE), K-Means clustering, and CNN/RNN classifiers in Keras and Scikit-learn, culminating in a first-author publication in <em>Fungal Genetics and Biology</em> (Nov 2025).",
    exp3_date: "Jul 2019 – Jul 2022",
    exp3_org: "University of Havana",
    exp3_role: "Data Specialist & Research Analyst",
    exp3_b1: "Extracted, cleaned, and modeled large multivariate datasets derived from 3D biological structures using Python, R, statistical methods, and ML classifiers (k-NN, SVM).",
    exp3_b2: "Taught and mentored undergraduate students in applied statistics, data cleaning, and quantitative interpretation.",
    skills_eyebrow: "CORE STACK",
    skills_title: "Technical & Business Capabilities",
    sk1_title: "BI & Data Architecture",
    sk1_desc: "SQL (complex joins, aggregations, KPI logic), Tableau, Power BI, Excel / Google Sheets, ETL pipelines, and automated data quality validation.",
    sk2_title: "Programming & AI Automation",
    sk2_desc: "Python (Pandas, Scikit-learn, Keras, Web Scraping, APIs), R (tidyverse, ggplot2), custom AI Agents & LLM workflows, and end-to-end report generation.",
    sk3_title: "Marketing & Product Analytics",
    sk3_desc: "Paid Media ROI (Meta, Google, TikTok, ChatGPT Ads), ROAS / CPA / CAC tracking, in-app engagement & search analytics, and competitive price intelligence.",
    sk4_title: "Machine Learning & Statistics",
    sk4_desc: "Exploratory Data Analysis (EDA), statistical inference, Deep Learning (CVAE, CNN, RNN), K-Means clustering, and supervised models (XGBoost, Random Forest, SVM).",
    cred_eyebrow: "BACKGROUND",
    cred_title: "Education, Publication & Certifications",
    edu_heading: "Education",
    edu1_title: "M.Sc. in Biotechnology",
    edu1_sub: "Yucatan Scientific Research Center (CICY) • Aug 2024",
    edu2_title: "B.Sc. in Biology",
    edu2_sub: "University of Havana • Jun 2019",
    lang_heading: "Languages",
    lang_detail: "Spanish (Native) • English (C1 Overall — Oxford Placement Test; B2–C1 Speaking)",
    pub_heading: "Peer-Reviewed Publication",
    pub_link: "GT_CVAE Code Repository ↗",
    cert_heading: "Certifications",
    cta_eyebrow: "LET'S CONNECT",
    cta_title: "Looking for a Data Analyst who bridges business strategy, BI, and AI automation?",
    cta_sub: "Available for remote Marketing Analytics, Business Intelligence, and Applied AI Automation roles worldwide.",
    copy_email: "Copy Email",
    copied_email: "Copied!",
    footer_loc: "Remote",
  },
  es: {
    nav_work: "Casos de Estudio",
    nav_exp: "Experiencia",
    nav_skills: "Capacidades",
    nav_creds: "Credenciales",
    nav_contact: "Contacto",
    nav_cv: "Descargar CV",
    hero_role: "Analista de Datos de Marketing y Negocio • Automatización con IA",
    hero_badge: "Disponible Remoto • Nivel Internacional",
    hero_title: 'Convirtiendo Datos de Marketing y E-Commerce en <span class="accent-text">Decisiones Automatizadas</span>.',
    hero_subtitle: 'Analista de Datos de Marketing y Negocio con <strong>más de 5 años de experiencia cuantitativa</strong> en e-commerce e investigación científica (M.Sc.). Combino <strong>SQL, Python, Tableau y Power BI</strong> con <strong>agentes de IA</strong> a medida para reducir en un 50% el tiempo de reporting y generar impacto comercial medible.',
    hero_cta_work: "Ver Casos de Estudio",
    hero_cta_cv: "Descargar CV (PDF)",
    panel_title: "resumen_impacto.analytics",
    kpi_1: "Reducción en tiempo de reporting e investigación mediante agentes de IA y pipelines Python/R",
    kpi_2: "Canales de pauta analizados (Meta, Google, TikTok y ChatGPT Ads)",
    kpi_3_val: "5+ años",
    kpi_3: "Analítica cuantitativa entre marketing e-commerce e investigación (M.Sc.)",
    kpi_4: "Proteínas modeladas con deep learning CVAE (artículo arbitrado, nov 2025)",
    work_eyebrow: "TRABAJO SELECCIONADO",
    work_title: "Casos de Estudio y Proyectos Aplicados",
    work_lead: "Sistemas automatizados, analítica comercial y modelos publicados de machine learning enfocados en resultados medibles.",
    filter_all: "Todos",
    filter_mkt: "Marketing e IA",
    filter_ml: "Deep Learning y Ciencia",
    filter_bi: "BI y Visualización",
    cs1_tag: "Automatización IA • Producción",
    cs1_metric: "-50% Tiempo de Reporting",
    cs1_title: "Agentes de IA para Inteligencia Competitiva y Reporting Automatizado",
    cs1_desc: "Diseñé flujos automatizados de punta a punta para 4 verticales de e-commerce (Viajes, Mercado/Alimentos, Envíos/Electrodomésticos y Recargas Móviles): implementando primero la lógica base en Python/R (web scraping, unificación y filtrado) y entrenando/configurando agentes de IA para ensamblar informes ejecutivos recurrentes.",
    cs1_impact: "Redujo en un 50% el tiempo operativo de análisis competitivo e informes, acelerando decisiones semanales de precios y promociones.",
    cs2_tag: "Marketing y Analítica de Producto",
    cs2_metric: "4 Canales Ads • 4 Líneas",
    cs2_title: "Analítica Multicanal de Ads, Ventas y Comportamiento en App",
    cs2_desc: "Construí dashboards ejecutivos en Tableau y pipelines SQL integrando el rendimiento de campañas pagadas (Meta Ads, Google Ads, TikTok Ads, ChatGPT Ads) con tendencias globales de ventas, interacción en app, búsquedas de clientes y engagement de comunicaciones de marketing.",
    cs2_impact: "Unificó la visibilidad comercial y de producto en todas las líneas de negocio para optimizar pauta y detectar oportunidades de conversión.",
    cs3_tag: "Artículo Arbitrado • Open Source",
    cs3_title: "GT_CVAE: Clasificación con Deep Learning de Glicosiltransferasas Fúngicas",
    cs3_desc: 'Autor de la implementación del Convolutional Variational Autoencoder (<code>CVAE.py</code>) integrando estructuras 3D de AlphaFold y atributos bioquímicos con clustering K-Means y clasificadores supervisados sobre 3,340 enzimas de 88 especies.',
    cs3_impact: "Publicado como primer autor en <em>Fungal Genetics and Biology</em> (nov 2025), superando métodos tradicionales basados solo en secuencia.",
    cs4_tag: "Automatización • Bioinformática",
    cs4_title: "Pipeline Masivo Automatizado en AlphaFold2 / ColabFold",
    cs4_desc: "Desarrollé un flujo automatizado por lotes para ejecutar predicciones estructurales 3D de múltiples proteínas en entornos cloud sin intervención manual.",
    cs5_tag: "Visualización Interactiva",
    cs5_title: "Gráfico Sunburst Interactivo para Análisis Metagenómico",
    cs5_desc: "Implementé visualizaciones jerárquicas interactivas tipo sunburst en R para explorar abundancias taxonómicas multinivel y comunicar distribuciones complejas con claridad.",
    cs6_tag: "Dashboard BI Interactivo",
    cs6_title: "Dashboard Ejecutivo de Rentabilidad Regional (Tableau)",
    cs6_desc: "Tablero interactivo que combina mapas de rentabilidad regional, dispersión de márgenes por categoría y tendencias de ingresos para exploración rápida por dirección comercial.",
    impact_label: "Impacto de Negocio:",
    outcome_label: "Resultado Científico:",
    cs_internal: "Sistema Comercial (Cuballama)",
    view_repo: "Ver Repositorio ↗",
    view_project: "Ver Proyecto ↗",
    view_dash: "Dashboard en Vivo ↗",
    more_work_text: "¿Quieres explorar más notebooks y experimentos en R, Python y SQL?",
    more_work_cta: "Ver perfil completo en GitHub ↗",
    exp_eyebrow: "TRAYECTORIA",
    exp_title: "Experiencia Profesional",
    exp1_date: "Feb 2025 – Actualidad",
    exp1_role: "Analista de Datos — Marketing y Operaciones Comerciales",
    exp1_b1: "Construí dashboards ejecutivos en Tableau e informes SQL semanales/mensuales de ventas globales y rendimiento de campañas pagadas (Meta, Google, TikTok, ChatGPT Ads) en Viajes, Mercado, Envíos y Recargas Móviles.",
    exp1_b2: "Implementé flujos base en Python/R y configuré/entrené agentes de IA sobre ellos para web scraping, unificación, filtrado, benchmarking competitivo y ensamblaje automático de informes, reduciendo un 50% el tiempo de ejecución.",
    exp1_b3: "Analicé interacción de usuarios en la app, búsquedas de clientes y engagement de campañas de marketing para detectar palancas de conversión y guiar la estrategia comercial.",
    exp2_date: "Jul 2022 – Jul 2024",
    exp2_org: "CICY (México)",
    exp2_role: "Científico de Datos (Investigación de Maestría)",
    exp2_b1: "Diseñé pipelines ETL en Python para limpiar y validar más de 3,340 secuencias proteicas y estructuras 3D de AlphaFold de 88 especies.",
    exp2_b2: "Implementé un Autoencoder Variacional Convolucional (CVAE), clustering K-Means y clasificadores CNN/RNN en Keras y Scikit-learn, culminando en una publicación como primer autor en <em>Fungal Genetics and Biology</em> (nov 2025).",
    exp3_date: "Jul 2019 – Jul 2022",
    exp3_org: "Universidad de La Habana",
    exp3_role: "Especialista en Datos e Investigador Analítico",
    exp3_b1: "Extraje, limpié y modelé conjuntos masivos de datos multivariados de estructuras biológicas 3D usando Python, R, métodos estadísticos y clasificadores ML (k-NN, SVM).",
    exp3_b2: "Impartí clases y tutorías universitarias en estadística aplicada, procesamiento de datos e interpretación cuantitativa.",
    skills_eyebrow: "STACK PRINCIPAL",
    skills_title: "Capacidades Técnicas y de Negocio",
    sk1_title: "BI y Arquitectura de Datos",
    sk1_desc: "SQL (consultas complejas, joins, lógica de KPIs), Tableau, Power BI, Excel / Google Sheets, pipelines ETL y validación automatizada de datos.",
    sk2_title: "Programación y Automatización IA",
    sk2_desc: "Python (Pandas, Scikit-learn, Keras, Web Scraping, APIs), R (tidyverse, ggplot2), Agentes de IA y flujos con LLMs, y generación automatizada de reportes.",
    sk3_title: "Marketing y Analítica de Producto",
    sk3_desc: "ROI de publicidad digital (Meta, Google, TikTok, ChatGPT Ads), seguimiento de ROAS / CPA / CAC, comportamiento y búsquedas en app, e inteligencia competitiva.",
    sk4_title: "Machine Learning y Estadística",
    sk4_desc: "Análisis Exploratorio (EDA), inferencia estadística, Deep Learning (CVAE, CNN, RNN), clustering K-Means y modelos supervisados (XGBoost, Random Forest, SVM).",
    cred_eyebrow: "FORMACIÓN",
    cred_title: "Educación, Publicación y Certificaciones",
    edu_heading: "Educación",
    edu1_title: "Maestría en Ciencias en Biotecnología",
    edu1_sub: "Centro de Investigación Científica de Yucatán (CICY) • Ago 2024",
    edu2_title: "Licenciatura en Biología",
    edu2_sub: "Universidad de La Habana • Jun 2019",
    lang_heading: "Idiomas",
    lang_detail: "Español (Nativo) • Inglés (C1 General — Oxford Placement Test; B2–C1 Oral)",
    pub_heading: "Publicación Científica Arbitrada",
    pub_link: "Repositorio GT_CVAE ↗",
    cert_heading: "Certificaciones",
    cta_eyebrow: "CONECTEMOS",
    cta_title: "¿Buscas un Analista de Datos que una estrategia comercial, BI y automatización con IA?",
    cta_sub: "Disponible para roles remotos de Marketing Analytics, Business Intelligence y Automatización con IA aplicada.",
    copy_email: "Copiar Email",
    copied_email: "¡Copiado!",
    footer_loc: "Remoto",
  },
};

let currentLang = "en";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  const cvHref = lang === "es" ? "assets/Alejandro_Gomez_CV_ES.pdf" : "assets/Alejandro_Gomez_CV_EN.pdf";
  const navCv = document.getElementById("nav-cv-btn");
  const heroCv = document.getElementById("hero-cv-en");
  if (navCv) navCv.setAttribute("href", cvHref);
  if (heroCv) heroCv.setAttribute("href", cvHref);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
});

// Project category filtering
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".project-card").forEach((card) => {
      const cats = (card.getAttribute("data-category") || "").split(" ");
      const visible = filter === "all" || cats.includes(filter);
      card.classList.toggle("hidden", !visible);
    });
  });
});

// Copy email button
const copyBtn = document.getElementById("copy-email-btn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("alejandrorex95@gmail.com");
      copyBtn.textContent = TRANSLATIONS[currentLang].copied_email;
      setTimeout(() => {
        copyBtn.textContent = TRANSLATIONS[currentLang].copy_email;
      }, 1800);
    } catch {
      window.location.href = "mailto:alejandrorex95@gmail.com";
    }
  });
}
