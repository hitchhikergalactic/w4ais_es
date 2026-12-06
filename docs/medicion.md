# Medición con Umami

`src/layouts/Base.astro` carga Umami (sin cookies) en todas las páginas, claras y oscuras, y registra los clics hacia formularios y redes. No se envía ningún dato personal, solo el tipo de acción, el destino y la página de origen. `vercel.json` permite `cloud.umami.is` y `gateway.umami.is` en la CSP.

| Evento | Cuándo se registra |
|---|---|
| `formulario-unirse` | Clic hacia el formulario de Airtable para unirse (`JOIN_FORM_URL`) |
| `formulario-mentoria` | Clic hacia el formulario de mentoría (`MENTOR_FORM_URL`) |
| `formulario-ponente` | Clic hacia el formulario de ponentes (`TALK_FORM_URL`) |
| `click-airtable` | Cualquier otro enlace a Airtable |
| `click-luma` | Clic hacia Luma |
| `click-bluedot`, `click-substack`, `click-linkedin`, `click-instagram`, `click-youtube`, `click-ias` | Clic hacia esas webs |
| `click-externo` | Cualquier otro enlace externo |
| `contacto-email` | Clic en un enlace `mailto:` |

Si cambia la URL de un formulario en `src/data/`, hay que actualizar su regla en `Base.astro`.

Los enlaces que se difundan fuera de la web deben llevar UTM (`utm_source`, `utm_medium`, `utm_campaign`), con la misma convención que aisafety.es.
