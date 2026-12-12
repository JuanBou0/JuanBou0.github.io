# Portfolio — Sistemas Autónomos y Agentes de IA

> **Web interactiva del portfolio:** [https://juanmartinbouchard-cloud.github.io/](https://juanmartinbouchard-cloud.github.io/)

Colección de arquitecturas, estudios técnicos y evolución por versiones de agentes autónomos en producción diseñados y operados por **Juan Martín Bouchard**, optimizados para funcionar **24/7 con coste de infraestructura de 0 €/mes**.

> **Nota sobre propiedad intelectual y seguridad operativa:** Los repositorios con el código fuente, credenciales y paneles operativos se mantienen en **privado**. Este repositorio y su sitio en GitHub Pages documentan de forma abierta la arquitectura, decisiones de ingeniería, diagramas de flujo e historial completo de versiones.

---

## Proyectos destacados

| Sistema | Rol | Última versión | Infraestructura | Coste | Caso técnico |
| --- | --- | --- | --- | --- | --- |
| **AgenteCaptacionWeb 24/7** | Agente autónomo de inteligencia comercial | `v1.4.0` | Cloudflare Workers + D1 + Gemini + Workers AI + Telegram | `0 €/mes` | [Ver ficha técnica](projects/agente-captacion-web.md) |
| **Auto Shorts Bot** | Pipeline *zero-touch* de generación y publicación de Shorts | `v3.0.0` | GitHub Actions + Python + Gemini 3 Flash + FFmpeg + YouTube API v3 | `0 €/mes` | [Ver ficha técnica](projects/auto-shorts-bot.md) |

---

## Principios de diseño

- **Operación continua a 0 €/mes:** diseño serverless y cron distribuido dentro de los límites reales de capas gratuitas sin tarjeta, sin depender de un PC encendido.
- **Resiliencia y control de cuotas:** enrutamiento dinámico de modelos IA, cachés persistentes, colas diferidas y *circuit breakers* automáticos ante errores `429`/`503`.
- **Seguridad y cumplimiento desde el diseño:** separación estricta entre entorno privado de ejecución y documentación pública, prevención de XSS/CSRF/SSRF y cumplimiento RGPD / LSSI-CE.
- **Versionado semántico y despliegue reproducible:** cada hito evolutivo cuenta con etiqueta semántica, notas de release y flujo de despliegue automatizado en los repositorios privados.
