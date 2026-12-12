const RELEASES = [
  {
    filterKey: "escala",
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
    filterKey: "ia",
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
    filterKey: "escala",
    projectLabel: "AgenteCaptacionWeb",
    version: "v1.2.0",
    date: "2026-12",
    category: "Escala & CI/CD",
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
    filterKey: "seguridad",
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
    filterKey: "pipeline",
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
  }
];

function setupJumpToArchitecture() {
  document.querySelectorAll("[data-jump-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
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
      : RELEASES.filter((item) => item.filterKey === filter);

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
  setupJumpToArchitecture();
  setupReleaseFilters();
});
