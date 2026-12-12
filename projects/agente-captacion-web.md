# AgenteCaptacionWeb 24/7 — Inteligencia Comercial Autónoma

- **Estado:** Producción 24/7 (Cloudflare Workers privado con autenticación HMAC-SHA256)
- **Versión actual:** `v1.4.0`
- **Coste de operación:** `0 €/mes`
- **Cobertura geográfica:** Comunidad de Madrid y expansión nacional en España (multisectorial para pymes)
- **Verificación automatizada:** `74` tests unitarios (16 suites) y tipado estricto TypeScript
- **Descarga pública (bundle compilado sin código fuente):** [Releases en `agente-captacion-web-releases`](https://github.com/JuanBou0/agente-captacion-web-releases/releases/latest)

---

## Problema que resuelve

Localizar restaurantes, bares, cafeterías y negocios locales independientes que aún carecen de web propia —y verificar que realmente no tienen presencia web— exige cruzar múltiples fuentes públicas sin saturar APIs gratuitas ni generar falsos positivos, manteniendo un flujo comercial compliant con la normativa española y europea.

## Arquitectura del sistema (0 €/mes)

1. **Orquestación Serverless (`Cloudflare Workers`):**
   - Cron autónomo ejecutado **8 veces al día** (`07:00–21:00 UTC`), procesando hasta `6` candidatos por ciclo bajo el límite estricto de CPU y subrequests del plan gratuito (`< 40 subrequests` por ejecución).
2. **Descubrimiento y verificación multifuente:**
   - Consulta geoespacial mediante **OpenStreetMap Overpass API** con tolerancia a respuestas XML/HTML inesperadas y rescate automático de zonas (`priority > 3`) con **Nominatim** y **Serper**.
   - Validación técnica mediante **Cloudflare DNS-over-HTTPS (`1.1.1.1`)** e inspección HTTP directa SSRF-safe (streaming limitado a `512 KB`).
3. **Almacenamiento e inteligencia en `Cloudflare D1`:**
   - Persistencia SQLite serverless para deduplicación de establecimientos, evidencias, cachés de investigación (`45 días`) y zonas (`30 días`), cola diferida, auditoría y retención automática a `90 días`.
4. **Router Dinámico de IA (`Google Gemini Free Tier` + `Cloudflare Workers AI`):**
   - Enrutamiento por tarea: cron utiliza asistencia determinista para no consumir cuota gratuita, reservando Gemini para mensajes y análisis bajo demanda.
   - Cadena de modelos gratuitos con caché de respuestas en D1, reinicio de cuotas sincronizado con horario **DST** de AI Studio, reservas atómicas, bloqueos de ejecución, *timeouts* de `10 s` por modelo (`30 s` de presupuesto manual), cero reintentos tras `503` en modelos experimentales y respaldo automático en **Cloudflare Workers AI**.
5. **Notificaciones y CRM Comercial Privado:**
   - Informes privados en **Telegram** únicamente para candidatos que superan el umbral de calidad (`≥ 70/100` con evidencias verificables) y alertas técnicas ante incidencias.
   - Panel de administración privado con cookie firmada **HMAC-SHA256**, CRM de seguimiento manual con preservación íntegra de historial, selector de tono comercial, vista previa interactiva con QR SVG y botones de contacto rápido en 1 clic.

## Seguridad y cumplimiento normativo (RGPD / LSSI-CE)

- **Sin spam automatizado:** el agente nunca envía mensajes automáticos a terceros; los borradores son exclusivamente para revisión y primer contacto humano autorizado.
- **Prioridad de canal LSSI:** prioriza visita presencial y llamada telefónica antes que mensajería digital.
- **Privacidad y supresión:** lista de supresión persistente (`suppression_list`), trazabilidad de origen, limpieza de PII antes de invocar LLMs externos y anonimización en un clic.
- **Hardening web:** CSP con `nonce`, protección contra XSS almacenado, CSRF estricto, comparación de credenciales en tiempo constante, *rate limiting* en D1 y validación de salidas LLM con **Zod**.

---

## Historial de versiones

| Versión | Hito | Resumen técnico |
| --- | --- | --- |
| `v1.4.0` | **Cron 8x Diario, Resiliencia Overpass y CI/CD** | Cadencia ampliada a 8 ejecuciones diarias (`MAX_LEADS_PER_RUN=6`), manejo seguro de XML en Overpass, rescate con Nominatim/Serper, 74 tests unitarios y flujo CI/Deploy en GitHub Actions. |
| `v1.3.0` | **Router Dinámico de IA y Resiliencia** | Enrutamiento por tarea, caché de IA en D1, cuotas DST con reservas atómicas, *timeouts* de `10 s` con `AbortSignal`, cola diferida ante `429`/`503` y fallback a Workers AI. |
| `v1.2.0` | **Expansión Nacional y CRM de Seguimiento** | Catálogo dinámico de zonas de España, soporte multisectorial, dashboard geográfico, botones de contacto en 1 clic, historial de contactos protegido en D1 y telemetría de modelos IA. |
| `v1.1.0` | **Seguridad, Caché y Cumplimiento RGPD/LSSI** | Endurecimiento XSS/CSRF/SSRF, CSP nonce, rate limit en D1, Zod estricto, cachés 45d/30d, cola de subrequests, lista de supresión, purga 90d y *circuit breaker* al 95 %. |
| `v1.0.0` | **Base Autónoma 24/7** | Arquitectura inicial sobre Cloudflare Workers + D1 + Gemini Free + Telegram + CRM privado a `0 €/mes`. |
