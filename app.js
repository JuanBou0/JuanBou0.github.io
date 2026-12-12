const RELEASES = [
  {
    project: "acw",
    projectLabel: "AgenteCaptacionWeb",
    version: "v1.4.0",
    date: "2026-12",
    category: "Escala & CI/CD",
    title: "Cron 8x Diario, Resiliencia Overpass XML y CI/CD",
    summary:
      "Cadencia autónoma ampliada a 8 ciclos diarios, tolerancia a respuestas XML de Overpass y pipeline de despliegue versionado en GitHub Actions.",
    highlights: [
      "Cron autónomo ampliado a 8 ejecuciones diarias (07:00–21:00 UTC) con MAX_LEADS_PER_RUN = 6.",
      "Manejo seguro de respuestas XML/HTML inesperadas en Overpass API y rescate automático de zonas con Nominatim y Serper.",
      "Suite de verificación de 74 tests unitarios (16 archivos Vitest) + TypeScript estricto.",
      "Flujo GitHub Actions para validar cada push y desplegar cualquier tag o release a Cloudflare Workers."
    ]
  },
  {
    project: "acw",
    projectLabel: "AgenteCaptacionWeb",
    version: "v1.3.0",
    date: "2026-12",
    category: "IA & Routing",
    title: "Router Dinámico de IA, Cuotas DST y Resiliencia",
    summary:
      "Enrutamiento inteligente por tipo de tarea, caché en D1, gestión de cuotas alineada con horario DST y respaldo automático.",
    highlights: [
      "Cron utiliza asistente determinista sin consumir cuota gratuita, reservando Gemini para solicitudes bajo demanda.",
      "Reservas atómicas, bloqueos de ejecución y reinicio de cuotas sincronizado con AI Studio (DST).",
      "Timeouts de 10 s por modelo (AbortSignal), cero reintentos tras 503 en modelos experimentales y presupuesto manual de 30 s.",
      "Cola diferida en D1 ante 429/503 y respaldo automático en Cloudflare Workers AI."
    ]
  },
  {
    project: "acw",
    projectLabel: "AgenteCaptacionWeb",
    version: "v1.2.0",
    date: "2026-12",
    category: "Escala",
    title: "Expansión Nacional (España) y CRM de Seguimiento",
    summary:
      "Soporte territorial dinámico en toda España, enfoque multisectorial para pymes y trazabilidad completa de contactos en D1.",
    highlights: [
      "Catálogo nacional de zonas, puntuación territorial dinámica y métricas por ciudad en el panel.",
      "Botones de outreach en 1 clic (WhatsApp, Instagram DM, teléfono y correo) en panel y Telegram (umbral >= 70).",
      "Toggle manual de estado contactado con preservación íntegra del historial y protección frente a fechas inventadas.",
      "Telemetría en vivo del estado y uso real de modelos de IA."
    ]
  },
  {
    project: "acw",
    projectLabel: "AgenteCaptacionWeb",
    version: "v1.1.0",
    date: "2026-12",
    category: "Seguridad",
    title: "Seguridad, Caché y Cumplimiento RGPD / LSSI-CE",
    summary:
      "Endurecimiento integral web y de red, cachés persistentes para coste cero y salvaguardas legales para España y la UE.",
    highlights: [
      "Prevención de XSS almacenado, CSP con nonce, CSRF estricto, comparación en tiempo constante y rate limit en D1.",
      "Fetch SSRF-safe limitado a 512 KB en streaming y validación estricta de respuestas LLM con Zod.",
      "Ordenación de canales LSSI (visita presencial/teléfono primero), lista de supresión persistente y limpieza de PII.",
      "Caché de investigación 45d, caché de zonas 30d, purga a 90d, circuit breaker al 95 % y alertas en Telegram."
    ]
  },
  {
    project: "acw",
    projectLabel: "AgenteCaptacionWeb",
    version: "v1.0.0",
    date: "2026-12",
    category: "Pipeline",
    title: "Base Autónoma 24/7 en Cloudflare Workers",
    summary:
      "Arquitectura serverless inicial a 0 €/mes sobre Workers, D1, Gemini Free Tier, verificación DoH/HTTP y alertas en Telegram.",
    highlights: [
      "Descubrimiento geoespacial en OpenStreetMap Overpass API y verificación técnica vía Cloudflare DoH (1.1.1.1).",
      "Base de datos Cloudflare D1 para establecimientos, evidencias, propuestas y deduplicación.",
      "Panel privado de administración con generación de borradores comerciales asistidos por IA."
    ]
  },
  {
    project: "asb",
    projectLabel: "Auto Shorts Bot",
    version: "v3.0.0",
    date: "2026-11",
    category: "IA & Routing",
    title: "Gemini 3 Flash (thinking_level=LOW) y Soundtrack Viral",
    summary:
      "Actualización del analizador en nube a Gemini 3 Flash, priorización de clips virales de alta retención y librería musical renovada.",
    highlights: [
      "Migración del módulo de guionización a gemini-3-flash-preview con thinking_level=LOW para menor latencia.",
      "Priorización de clips de streamers de alto alcance y retención.",
      "Nueva librería musical slowed integrada directamente en el mezclador de editor.py y analyzer.py."
    ]
  },
  {
    project: "asb",
    projectLabel: "Auto Shorts Bot",
    version: "v2.0.0",
    date: "2026-11",
    category: "Pipeline",
    title: "Pivote al Formato US Streamer Plug (UNIKPLUG)",
    summary:
      "Rediseño integral del scraper, analizador, editor y publicador hacia clips virales de streamers estadounidenses.",
    highlights: [
      "Reajuste de ventana de duración (15–55 s) y criterios de selección viral.",
      "Adaptación de rótulos dinámicos, estética visual y pistas ambientales al estilo UNIKPLUG.",
      "Sincronización automática de history.json en Git tras cada ejecución para garantizar cero repeticiones."
    ]
  },
  {
    project: "asb",
    projectLabel: "Auto Shorts Bot",
    version: "v1.1.0",
    date: "2026-11",
    category: "Escala",
    title: "YouTube Data API v3 y Runtime Deno para yt-dlp",
    summary:
      "Sustitución de la publicación por navegador en la nube por subida resumible oficial vía YouTube Data API v3.",
    highlights: [
      "Nuevo módulo api_uploader.py con autenticación OAuth mediante token seguro en secrets.",
      "Integración de Deno v2 en el runner de GitHub Actions para extracción estable con yt-dlp.",
      "Mejoras de estabilidad headless y User-Agent para ejecuciones locales."
    ]
  },
  {
    project: "asb",
    projectLabel: "Auto Shorts Bot",
    version: "v1.0.0",
    date: "2026-11",
    category: "Pipeline",
    title: "Bot Zero-Touch Inicial (1080×1920 en la Nube)",
    summary:
      "Primera versión autónoma ejecutada cada 4 horas en GitHub Actions con Pillow, FFmpeg y Gemini.",
    highlights: [
      "Autodescarga inicial de música y efectos SFX libres de derechos (setup_assets.py).",
      "Composición vertical 1080×1920 con fondo desenfocado, spotlight circular, freeze-frame y subtítulos PNG.",
      "Orquestación automatizada cada 4 horas en ubuntu-latest a 0 €/mes."
    ]
  }
];

function setupArchitectureTabs() {
  const tabs = Array.from(document.querySelectorAll("[data-arch-tab]"));
  const panels = {
    acw: document.getElementById("panel-acw"),
    asb: document.getElementById("panel-asb")
  };

  function activateTab(key, focusTab = false) {
    tabs.forEach((tab) => {
      const isTarget = tab.dataset.archTab === key;
      tab.classList.toggle("is-active", isTarget);
      tab.setAttribute("aria-selected", String(isTarget));
      if (isTarget && focusTab) {
        tab.focus();
      }
    });

    Object.entries(panels).forEach(([panelKey, panel]) => {
      if (!panel) return;
      const active = panelKey === key;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activateTab(tab.dataset.archTab);
    });
  });

  document.querySelectorAll("[data-jump-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jumpArch;
      activateTab(target);
      const section = document.getElementById("arquitectura");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function renderTimeline(filter = "all") {
  const container = document.getElementById("timeline-list");
  if (!container) return;

  const items =
    filter === "all"
      ? RELEASES
      : RELEASES.filter((item) => item.project === filter);

  container.textContent = "";

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "release-card";

    const header = document.createElement("div");
    header.className = "release-header";

    const meta = document.createElement("div");
    meta.className = "release-meta";

    const verPill = document.createElement("span");
    verPill.className = "ver-pill";
    verPill.textContent = item.version;

    const projPill = document.createElement("span");
    projPill.className = "proj-pill";
    projPill.textContent = item.projectLabel;

    const catPill = document.createElement("span");
    catPill.className = "cat-pill";
    catPill.textContent = item.category;

    meta.append(verPill, projPill, catPill);

    const dateSpan = document.createElement("span");
    dateSpan.className = "release-date";
    dateSpan.textContent = item.date;

    header.append(meta, dateSpan);

    const titleRow = document.createElement("div");
    titleRow.className = "release-title-row";

    const title = document.createElement("h3");
    title.className = "release-title";
    title.textContent = item.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "toggle-details";
    const expandedByDefault = index === 0;
    toggleBtn.setAttribute("aria-expanded", String(expandedByDefault));
    toggleBtn.textContent = expandedByDefault ? "Ocultar detalles" : "Ver detalles";

    titleRow.append(title, toggleBtn);

    const summary = document.createElement("p");
    summary.className = "release-summary";
    summary.textContent = item.summary;

    const detailsList = document.createElement("ul");
    detailsList.className = "release-details";
    detailsList.hidden = !expandedByDefault;

    item.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      detailsList.appendChild(li);
    });

    toggleBtn.addEventListener("click", () => {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      const next = !isExpanded;
      toggleBtn.setAttribute("aria-expanded", String(next));
      toggleBtn.textContent = next ? "Ocultar detalles" : "Ver detalles";
      detailsList.hidden = !next;
    });

    card.append(header, titleRow, summary, detailsList);
    container.appendChild(card);
  });
}

function setupReleaseFilters() {
  const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((other) => {
        other.classList.toggle("is-active", other === btn);
      });
      renderTimeline(filter);
    });
  });

  renderTimeline("all");
}

document.addEventListener("DOMContentLoaded", () => {
  setupArchitectureTabs();
  setupReleaseFilters();
});
