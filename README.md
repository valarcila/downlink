# downlink

Programación web I, cliente.

downlink es una aplicación hecha con next.js que muestra las últimas notas de prensa de la NASA. Permite buscar noticias en su archivo y abrir cada una en su propia página.

## Cómo probarlo

Se debe ejecutar `npm install`, `npm run dev` para iniciar la aplicación y `npm run test:run` para ejecutar los tests con vitest.

downlink se divide en tres partes:

1. **Home** (`/`). Muestra las seis noticias más recientes y un enlace "View all news" para verlas todas.

2. **News** (`/news`). Al abrir la página, muestra las 24 noticias más recientes. Al enviar una búsqueda, consulta el archivo de notas de prensa de la NASA y muestra hasta 24 coincidencias.

    Si no hay coincidencias, aparece "No matching news". Si se envía el formulario vacío, el buscador recupera la lista inicial sin hacer otra petición.

3. **Article** (`/news/[slug]`). Muestra la imagen, la fecha, el título y el resumen de la noticia, con un enlace a la noticia completa en la web de la NASA.

    Si el slug no existe, se llama a `notFound()` y aparece la página "No signal".

Si falla la carga de datos, `error.js` muestra el mensaje "Signal lost" y un botón "Try again".

Para probar la API, se abre `http://localhost:3000/api/news?q=mars`.

## Uso de IA

Utilicé claude como apoyo durante el desarrollo y v0 de vercel como referencia para la interfaz.

**Prompt 1. Necesito una ruta de api para cada noticia?**

Inicialmente creé `api/news/[slug]/route.js` para devolver una sola noticia.

Luego descubrí que era innecesario porque ningún componente llamaba a esa ruta. La página `/news/[slug]` ya obtiene la noticia en el servidor llamando directamente a `getArticle()`, que está en `lib/news.js`.

**Prompt 2. Por qué no vuelve el listado al borrar el texto del buscador?**

Al enviar el formulario vacío, `Search` llamaba a `/api/news?q=`. En `route.js` uso `safeParse()` para validar el texto con un esquema zod. El esquema exige al menos un carácter. Como el texto estaba vacío, la api devolvía un error HTTP 400.

La solución fue comprobar `query.trim()` en `handleSubmit()` y, si el texto queda vacío, volver a la lista inicial sin llamar a la api.

## Autopsia

**Decisión 1. Sin `loading.js`**

Decidí no implementar `loading.js`. Si next.js ya ha empezado a enviar la página de carga, la respuesta puede quedarse con el código HTTP 200 aunque se llame a `notFound()`. Era mejor comprobar primero si la noticia existe y devolver un 404 si no se encuentra.

El inconveniente es que no hay página de carga, pero preferí mantenerlo así porque me parecía más importante que el status fuera correcto.

**Decisión 2. Buscar en el archivo de la NASA**

Inicialmente descargaba las 24 noticias más recientes y las filtraba por título y descripción en `route.js`. Por eso solo podía encontrar coincidencias dentro de ese listado.

Decidí enviar el término de búsqueda a la NASA con el parámetro `search`. Así también se pueden encontrar noticias antiguas. El inconveniente es que el término puede aparecer en el texto completo de la noticia y no verse en el título ni en la descripción.
