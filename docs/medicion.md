# Medición con Umami

`src/layouts/Base.astro` carga Umami (sin cookies) en todas las páginas, claras y oscuras, y registra los clics hacia formularios y redes. No se envía ningún dato personal, solo el tipo de acción, el destino y la página de origen. `vercel.json` permite `cloud.umami.is` y `gateway.umami.is` en la CSP.

| Evento | Cuándo se registra |
|---|---|
| `formulario-unirse` | Clic hacia el formulario de Airtable para unirse (`JOIN_FORM_URL`) |
| `formulario-mentoria` | Clic hacia el formulario de mentoría (`MENTOR_FORM_URL`) |
| `formulario-ponente` | Clic hacia el formulario de ponentes (`TALK_FORM_URL`) |
| `click-airtable` | Cualquier otro enlace a Airtable |
| `click-luma` | Clic hacia Luma |
| `click-bluedot-evento` | Clic en la tarjeta de un evento del calendario de BlueDot en Luma (los de `src/data/events-extra.mjs`) |
| `click-slack` | Clic hacia el canal de Slack |
| `click-bluedot`, `click-substack`, `click-linkedin`, `click-instagram`, `click-youtube`, `click-ias` | Clic hacia esas webs |
| `click-externo` | Cualquier otro enlace externo |
| `contacto-email` | Clic en un enlace `mailto:` |
| `click-proximo-seminario` | Clic en `/next-seminar`, la función de Vercel que redirige a Luma y que por sí sola no deja rastro en Umami |
| `click-unete-ancla` | Clic en un enlace `#join` hacia el bloque «Shape safe AI» |
| `abrir-foto` | Clic en una foto de la galería de una delegación |

También se registra el clic con la rueda del ratón (abrir en pestaña nueva). Las visitas a cada página, clara u oscura, las cuenta Umami por sí solo. No se mide la reproducción de los vídeos de YouTube incrustados: ocurre dentro del iframe de YouTube y Umami no la ve.

Si cambia la URL de un formulario en `src/data/`, hay que actualizar su regla en `Base.astro`.

Los enlaces que se difundan fuera de la web deben llevar UTM (`utm_source`, `utm_medium`, `utm_campaign`), con la misma convención que aisafety.es.

Todos los enlaces de la web a Luma, incluida la redirección `/next-seminar`, llevan `utm_source=w4ais_web`. Hasta diciembre de 2026, los de próximos eventos y sesiones usaban `women4aisafety.com`, y el resto no llevaba etiqueta.
