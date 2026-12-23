# Página web de Dulces Princesas

Esta carpeta es la página de reservas y de confirmación de citas que va en tu dominio.
Las citas se siguen guardando en tu hoja de Google: la página solo se comunica con ella.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página completa: reservar (dirección normal) y confirmar cita (`?cita=...`). |
| `config.js` | Lo único que tienes que editar: la dirección de la agenda de Google. |
| `imagenes/vista-previa.jpg` | Imagen que sale al compartir el link en WhatsApp o Facebook. |
| `imagenes/icono*.png` | Íconos de la pestaña y de la app instalada en la tablet. |
| `panel/` | **App del salón para la tablet** (calendario, confirmar, reprogramar, pagos, nueva cita). Protegida con clave. |

---

## Paso 1. Actualizar Apps Script

1. Pega el `Agenda.gs` nuevo en **los dos proyectos** (el de la hoja y el web) y guarda.
2. En el proyecto web: **Implementar → Gestionar implementaciones → ✏️ → Versión: Nueva versión → Implementar**.
3. Copia la URL de la aplicación web (la que termina en `/exec`).

## Paso 2. Publicar la página en GitHub Pages (gratis)

1. Crea una cuenta en **github.com**.
2. Arriba a la derecha: **+ → New repository**.
   - Nombre: `agenda`
   - Debe ser **Public** (GitHub Pages gratis funciona con repositorios públicos).
   - Toca **Create repository**.
3. En el repositorio, toca **uploading an existing file** (o **Add file → Upload files**) y arrastra
   `index.html`, `config.js` y la carpeta `imagenes`. Abajo toca **Commit changes**.
4. Abre `config.js` en GitHub, toca el **lápiz ✏️**, reemplaza
   `PEGA_AQUI_LA_URL_QUE_TERMINA_EN_EXEC` por la URL del paso 1 (deja las comillas) y toca **Commit changes**.
5. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y **Save**.
6. Espera 1 o 2 minutos y recarga. Arriba aparece la dirección de tu página:
   `https://TU-USUARIO.github.io/agenda/`

> La página no guarda ningún dato privado: la URL de la agenda ya es pública y todas las reglas
> (horarios, cruces, código secreto de cada cita) se revisan en Google.

## Paso 3. Conectar la hoja con la página

1. En la hoja, ve a **Configuración**, fila **"Enlace de la aplicación web (confirmaciones)"**,
   y pega la dirección de tu página (`https://TU-USUARIO.github.io/agenda/`).
2. Usa **📅 Agenda → Regenerar mensajes de WhatsApp**.
3. Desde ahora los links de confirmación quedan así: `https://TU-USUARIO.github.io/agenda/?cita=C-0007.código`

## Paso 4. Actualizar la página cuando quieras

- **Diseño o textos de la página:** abre `index.html` en GitHub → lápiz ✏️ → cambia → **Commit changes**.
  En 1 o 2 minutos se publica solo.
- **Servicios, precios, horarios, fotos, festivos:** se cambian en la hoja de Google, como siempre.
  La página los toma automáticamente.
- **Lógica de la agenda (código):** pega el código nuevo en los dos proyectos de Apps Script y
  en el web usa **✏️ → Nueva versión** (nunca "Nueva implementación", para que la URL no cambie).

## Paso 5. Cuando compres el dominio

1. En GitHub: **Settings → Pages → Custom domain**, escribe tu dominio (por ejemplo `dulcesprincesas.com.co`) y **Save**.
2. En la página del proveedor donde compraste el dominio, entra a la configuración **DNS** y crea:
   - 4 registros **A** para el dominio principal (`@`), apuntando a:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 registro **CNAME** para `www` apuntando a `TU-USUARIO.github.io`
   (Verifica estos datos en la guía oficial de GitHub Pages antes de crearlos: "Managing a custom domain for your GitHub Pages site").
3. Cuando GitHub lo permita, marca **Enforce HTTPS** (puede tardar hasta un día).
4. En la hoja, cambia la fila del enlace por `https://dulcesprincesas.com.co/` y regenera los mensajes de WhatsApp.
5. En `index.html` cambia la línea de `og:image` por la dirección completa:
   `https://dulcesprincesas.com.co/imagenes/vista-previa.jpg` (así la vista previa de WhatsApp muestra tu logo).

---

## Paso 6. App del salón en la tablet y el celular

La app está en la carpeta `panel` y queda en: `https://TU-USUARIO.github.io/agenda/panel/`
(o `https://tudominio.com/panel/` cuando tengas el dominio). Las clientas no la ven: pide clave.

1. Sube también la carpeta `panel` a GitHub (junto con las imágenes nuevas de `imagenes`).
2. En el proyecto de la hoja ejecuta **📅 Agenda → Instalar / reparar**: aparece en **Configuración** la fila
   **"Clave del panel del salón (tablet)"**. Escribe ahí una clave de **al menos 6 números o letras**.
3. En la tablet abre la dirección del panel y escribe la clave.
4. Instálala como app (queda con la corona en la pantalla de inicio y se abre a pantalla completa).
   Funciona igual en la tablet y en el celular de la estilista:
   - **Android (Chrome):** menú **⋮ → Instalar aplicación** (o **Agregar a la pantalla principal**).
   - **iPhone o iPad (Safari):** botón **Compartir → Agregar a inicio**.
   En el celular, el botón redondo **+** de abajo a la derecha crea una cita nueva.

Qué hace la app:
- Semana con el número de citas por día y la lista del día elegido (hora, clienta, servicio, estado y si ya pagó).
- Al tocar una cita: **Enviar WhatsApp**, **Confirmar**, **Atendida**, **No asistió**, **Cancelar**, **Cambiar día u hora** y **registrar el pago** (Efectivo, Transferencia o Tarjeta).
- **+ Nueva cita** para clientas que llaman o llegan al local (solo muestra horas libres).
- Se actualiza sola cada minuto. Todo queda guardado en la misma hoja de Google.

Seguridad:
- La sesión dura 30 días en la tablet. **Si cambias la clave en la hoja, todas las tablets y celulares tienen que entrar de nuevo** (útil si se pierde la tablet).
- Después de 5 claves equivocadas, el ingreso se bloquea 15 minutos.
- La tablet no guarda las citas: siempre las pide a Google, así que necesita internet.
