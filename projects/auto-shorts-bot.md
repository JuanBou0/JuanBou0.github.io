# Auto Shorts Bot — Pipeline Autónomo de Vídeo Vertical

- **Estado:** Operativo en la nube (GitHub Actions privado)
- **Versión actual:** `v3.0.0`
- **Coste de operación:** `0 €/mes`
- **Formato de salida:** Vídeo vertical `1080×1920` (YouTube Shorts)

---

## Problema que resuelve

Mantener un canal de vídeos cortos con edición consistente —detección de momentos clave, rotulación sincronizada, música de fondo, efectos de impacto y publicación periódica— requiere horas de edición manual diaria. **Auto Shorts Bot** automatiza de extremo a extremo el ciclo completo en la nube sin hardware dedicado.

## Arquitectura del pipeline (0 €/mes)

1. **Orquestación Cloud (`GitHub Actions`):**
   - Ejecución programada automáticamente cada **4 horas** (`cron`) en runners efímeros `ubuntu-latest`, con soporte de ejecución manual bajo demanda (`workflow_dispatch`, incluyendo modo *dry-run* sin subida).
2. **Descubrimiento y extracción (`Scraper` + `yt-dlp` + `Deno`):**
   - Búsqueda automatizada de clips virales de *streamers* estadounidenses filtrados por duración (`15–55 s`) y tracción, evitando duplicados mediante `history.json` versionado automáticamente.
3. **Dirección creativa con IA (`Gemini 3 Flash`):**
   - Análisis multimodal del clip con `gemini-3-flash-preview` (`thinking_level=LOW`) para generar en JSON estructurado el título viral, descripción optimizada, segundo exacto de *freeze-frame*, rótulo de impacto y subtítulos cronometrados.
4. **Motor de renderizado vertical (`Pillow` + `FFmpeg`):**
   - Composición `1080×1920` con fondo desenfocado dinámico para clips horizontales, capas PNG transparentes de alta legibilidad, efecto *freeze-frame* con foco circular, mezcla multi-pista (audio original + música *slowed* + SFX) y normalización.
5. **Publicación automatizada (`YouTube Data API v3`):**
   - Subida resumible autenticada mediante token seguro sin depender de interfaz gráfica de navegador, registrando el clip procesado para garantizar cero repeticiones futuras.

---

## Historial de versiones

| Versión | Hito | Resumen técnico |
| --- | --- | --- |
| `v3.0.0` | **Gemini 3 Flash y Soundtrack Viral** | Actualización del analizador en nube a `gemini-3-flash-preview` (`thinking_level=LOW`), priorización de clips virales de alta retención y renovación de librería musical *slowed*. |
| `v2.0.0` | **Pivote US Streamer Plug (UNIKPLUG)** | Rediseño completo de scraper, analizador, editor y publicador al formato US Streamer Plug con nuevos umbrales de duración y estilo visual. |
| `v1.1.0` | **YouTube Data API v3 y Runtime Deno** | Incorporación de subida oficial resumible por API v3, integración del runtime Deno para `yt-dlp` y mejoras de estabilidad *headless*. |
| `v1.0.0` | **Bot Zero-Touch Inicial** | Primera versión autónoma completa en GitHub Actions con análisis Gemini, renderizado vertical `1080×1920` en Pillow + FFmpeg y publicación automatizada. |
