# 🛠️ DevcitoUtils

> **La navaja suiza para el desarrollo moderno.** Una colección de herramientas premium para desarrolladores, de código abierto, ultrarrápidas y enfocadas en la privacidad. 100% serverless, locales y seguras.

<p align="center">
  <img src="https://img.shields.io/badge/Astro-v7.x-ff5d01?style=for-the-badge&logo=astro&logoColor=white" alt="Astro" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.x-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Licencia-MIT-green?style=for-the-badge" alt="License" />
</p>

---

## ✨ Características Principales

- **🔒 Privacidad Ante Todo:** Todos los cálculos se realizan localmente en tu navegador. Tus datos e información sensible nunca son enviados a servidores externos.
- **⚡ Velocidad Increíble:** Construido sobre **Astro 7** y **Tailwind CSS v4** para ofrecer una carga casi instantánea, transiciones sumamente fluidas y cero dependencias innecesarias de backend.
- **🎨 Interfaz Premium:** Animaciones sutiles, efectos de brillo estilo *mesh gradient*, soporte para pantallas de alta densidad y una UX ultra refinada.
- **🌗 Tema claro y oscuro:** Sigue la preferencia del sistema hasta que elijas un tema; tu elección se guarda en el navegador.
- **📱 Responsive & Glassmorphism:** Diseñado con un estilo moderno y elegante que se adapta perfectamente tanto a computadoras de escritorio como a dispositivos móviles.
- **🔎 Búsqueda flexible:** Encuentra herramientas por nombre, función o tecnología, sin preocuparte por las tildes ni el orden de las palabras.

---

## 🧰 Catálogo de Herramientas Incluidas

### 📂 Generales & Redireccionamiento Externo
*   **[Nuevo] 🎨 Armonic Themes ([themes.devcito.org](https://themes.devcito.org)):** Genera paletas accesibles y expórtalas a Tailwind CSS o variables CSS.
*   **[Nuevo] 🔀 Switchtool ([switch.devcito.org](https://switch.devcito.org)):** Gestiona versiones de herramientas de desarrollo en Windows.
*   **[Nuevo] 🔍 Diferenciador de Archivos ([diff.devcito.org](https://diff.devcito.org)):** Compara textos o archivos de código línea por línea sin subir nada a ningún servidor.
*   **[Nuevo] 📱 Generador de Códigos QR ([qr.devcito.org](https://qr.devcito.org)):** Crea códigos QR personalizados para tus URLs, contraseñas de Wi-Fi, textos y más.
*   **🔄 Conversor de Archivos ([converter.devcito.org](https://converter.devcito.org)):** Herramienta optimizada para cambiar el formato de tus archivos en segundos.

### 🔑 Seguridad & Criptografía
*   **🔑 Generador de Llaves SSH:** Generación de pares de llaves RSA seguras utilizando la entropía obtenida del movimiento de tu mouse.
*   **🛡️ Verificador de Firma HMAC:** Valida firmas digitales HMAC-SHA256 con claves secretas de forma local.
*   **🔏 Generador de Hashes (SHA):** Calcula resúmenes SHA-1, SHA-256, SHA-512, etc., en tiempo real.

### 📝 Utilidades de Texto & Codificación
*   **📦 Codificador / Decodificador Base64:** Traduce texto plano a Base64 y viceversa sin esfuerzo.
*   **🤖 Reescritor de Texto con IA:** Optimiza, resume o reformula textos de forma interactiva.
*   **🔢 Contador de Texto:** Estadísticas instantáneas de caracteres, palabras, líneas y peso en bytes.
*   **🔗 Codificador / Decodificador URL:** Codifica parámetros de consulta para URLs de forma correcta y segura.

### 💻 Utilidades de Desarrollo
*   **⚙️ Formateador y Validador JSON:** Embellece, minifica e identifica errores sintácticos en estructuras JSON.
*   **🎟️ Decodificador de JWT:** Decodifica e inspecciona la cabecera (header), cuerpo (payload) y firma de tokens JWT.
*   **⏰ Conversor de Timestamp:** Convierte fechas de Unix Epoch a formatos legibles y viceversa.
*   **🔢 Conversor a Array de Bytes:** Traduce cadenas de texto en su representación en bytes (Hexadecimal, Decimal, Binario).
*   **📝 Previsualizador de Markdown:** Editor interactivo con renderizado de Markdown a HTML en vivo.
*   **📐 Generador de TypeScript desde JSON:** Convierte objetos JSON en interfaces o types de TypeScript con detección de fechas ISO, campos opcionales y resaltado de sintaxis.
*   **🆔 Generador de UUID / GUID:** Genera identificadores únicos en versiones v1, v4, v7, nil y max, con múltiples formatos de salida y validador integrado.
*   **🚫 Generador de .gitignore:** Crea archivos `.gitignore` completos seleccionando plantillas por lenguaje, framework, sistema operativo, editor y herramientas cloud.

---

## 🚀 Comenzando en Local

Sigue estos sencillos pasos para clonar el repositorio y levantar el entorno de desarrollo en tu computadora:

### Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) 22.23.4 o superior y el gestor de paquetes de tu preferencia (`npm`, `pnpm` o `yarn`). Se recomienda el uso de `pnpm`.

### Instalación de Dependencias

```bash
pnpm install
```

### Ejecutar Servidor de Desarrollo

Levanta un servidor local en `http://localhost:4321`:

```bash
pnpm dev
```

### Compilar para Producción

Genera el build optimizado de la aplicación estática en la carpeta `docs/`:

```bash
pnpm build
```

### Ejecutar las pruebas

```bash
pnpm test
```

### Previsualizar Compilación de Producción

Ejecuta un servidor local para inspeccionar la versión final compilada:

```bash
pnpm preview
```

### SEO y publicación

El build genera `sitemap.xml` con la portada y todas las herramientas locales, además de `robots.txt` con la dirección del sitemap. Las URLs canónicas usan el dominio configurado en `astro.config.mjs` y una barra final, como el sitio publicado en GitHub Pages.

Después de publicar:

1. Verifica que `https://tools.devcito.org/sitemap.xml` y las URLs del sitemap respondan correctamente. Si el sitemap devuelve 404, confirma que se haya publicado la compilación actual de `docs/`.
2. Revisa el `robots.txt` público: Cloudflare puede modificarlo o servir sus propias reglas de rastreo. Si no anuncia el sitemap, ajusta la configuración de Cloudflare o envíalo directamente en Search Console.
3. Verifica la propiedad en Google Search Console, envía el sitemap y usa la inspección de URL para comprobar la indexación.

El sitemap y los datos estructurados ayudan a descubrir e interpretar las páginas, pero no garantizan indexación, posiciones ni resultados enriquecidos. Google exige una reseña o valoración real para los resultados enriquecidos de aplicaciones; no se deben inventar valoraciones.

---

## 🛠️ Tecnologías Usadas

- **[Astro](https://astro.build/)** - El framework web de última generación enfocado en el rendimiento.
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Framework CSS de utilidad optimizado para compilación ultra veloz.
- **[Vite](https://vitejs.dev/)** - Frontend tooling rápido para una experiencia de desarrollo fluida.

---

## 👨‍💻 Contribuir y Comunidad

¿Quieres sugerir una nueva herramienta o reportar un error? ¡Toda contribución es bienvenida!
Visítanos en **[Devcito](https://devcito.org)** o revisa nuestra organización en **[GitHub](https://github.com/programmercito)**.

Hecho con ❤️ por **[Devcito](https://devcito.org)**.
