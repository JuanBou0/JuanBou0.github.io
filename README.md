# Portfolio — AgenteCaptacionWeb 24/7 (Ingeniería de Agentes IA)

> **Web interactiva del portfolio:** [https://juanbou0.github.io/](https://juanbou0.github.io/)

Documentación arquitectónica, decisiones de ingeniería y evolución por versiones de **AgenteCaptacionWeb 24/7**, agente autónomo de inteligencia comercial diseñado por **Juan Martín Bouchard** para operar **24/7 con coste de infraestructura de 0 €/mes**.

> **Nota sobre propiedad intelectual y seguridad operativa:** El repositorio con el código fuente, tests y configuración operativa permanece en **privado**. Este repositorio y su sitio en GitHub Pages documentan de forma abierta la arquitectura, diagramas e historial completo de versiones, y enlazan con el bundle compilado público sin código fuente ni datos privados.

---

## Sistema en producción

| Sistema | Rol | Última versión | Infraestructura | Coste | Descarga pública (sin código fuente) | Caso técnico |
| --- | --- | --- | --- | --- | --- | --- |
| **AgenteCaptacionWeb 24/7** | Agente autónomo de inteligencia comercial | `v1.4.0` | Cloudflare Workers + D1 + Gemini + Workers AI + Telegram | `0 €/mes` | [Bundle Cloudflare (`v1.4.0`)](https://github.com/JuanBou0/agente-captacion-web-releases/releases/latest) | [Ver ficha técnica](projects/agente-captacion-web.md) |

---

## Principios de diseño

- **Operación continua a 0 €/mes:** diseño serverless y cron distribuido dentro de los límites reales de capas gratuitas sin tarjeta, sin depender de un PC encendido.
- **Resiliencia y control de cuotas:** enrutamiento dinámico de modelos IA, cachés persistentes, colas diferidas y *circuit breakers* automáticos ante errores `429`/`503`.
- **Seguridad y cumplimiento desde el diseño:** separación estricta entre entorno privado de ejecución y documentación pública, prevención de XSS/CSRF/SSRF y cumplimiento RGPD / LSSI-CE.
- **Versionado semántico y despliegue reproducible:** cada hito evolutivo cuenta con etiqueta semántica, notas de release y flujo de despliegue automatizado en Cloudflare Workers.
