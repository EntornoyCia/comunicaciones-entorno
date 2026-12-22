# Comunicaciones externas y comercial · Entorno y Compañía

Páginas de los servicios de Entorno y Compañía.

| Carpeta | Contenido |
|---|---|
| `solicitud-empresas/` | Formulario de solicitudes para empresas |
| `solicitud-personas/` | Formulario de solicitudes para personas |
| `panel-comercial/` | Panel del área comercial |
| `portafolio/` | Portafolio para empresas |
| `personas/` | Portafolio para personas |
| `salud-mental/` | Portafolio de salud mental |
| `biomecanico/` | Portafolio de riesgo biomecánico |
| `instructivos/remisiones-web/` | Instructivo con voz: cómo agendan las empresas una remisión en el portal |
| `instructivos/certificados/` | Instructivo con voz: cómo descargan las empresas certificados, recomendaciones y laboratorios |
| `instructivos/preparacion-rx-columna/` | Instructivo con voz: preparación de pacientes para rayos X de columna, según el grupo de edad |
| `instructivos/recomendaciones-examenes/` | Instructivo con voz: recomendaciones antes de 5 exámenes, cada uno con su enlace (`#ocupacional`, `#optometria`, `#unas`, `#coprologico`, `#frotis`) |
| `manual-de-marca/` | Manual de marca; las descargas de logos están cifradas y piden código de acceso |
| `adn/` | Modelo 5E, guía de inducción y reinducción |

## Para tener en cuenta

- Este repositorio es público. No subir solicitudes, exportaciones del panel ni datos de pacientes o clientes.
- No escribir en ningún archivo el código de acceso a las descargas del manual.
- El panel guarda las solicitudes en el navegador de cada computador. No pasan de un equipo ni de una dirección a otra: hay que exportarlas antes de un cambio.
- Los formularios envían las solicitudes por correo a gestioncomercial@entornoycia.co mediante FormSubmit.

## Cambiar la dirección del sitio

Las páginas usan enlaces relativos. Solo hay que cambiar:

1. Los PDF: `python3 herramientas/enlaces_pdf.py https://nueva-direccion/` (requiere `pypdf`).
2. La dirección fija de `SITIO` en `panel-comercial/index.html`, que usa la copia del panel en Claude.
