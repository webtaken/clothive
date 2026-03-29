# ✂️ Clothive

Clothive es una aplicación web innovadora que transforma tus bocetos a mano alzada en impresionantes diseños de moda fotorealistas utilizando Inteligencia Artificial.

A través de un lienzo interactivo integrado, los usuarios pueden dibujar sus ideas, elegir colores, seleccionar el tipo de prenda y, con un solo clic, ver cómo una IA (Replicate con ControlNet) convierte esos trazados en prendas de ropa de alta calidad.

## 🚀 Tecnologías

Este proyecto está construido con un enfoque moderno:
- **[Next.js 16 (React 19)](https://nextjs.org)**: Con App Router.
- **[TypeScript](https://www.typescriptlang.org/)**: Para tener código seguro y predecible.
- **[Tailwind CSS (v4) & Shadcn UI](https://tailwindcss.com)**: Para un diseño limpio, moderno y adaptable.
- **[Ink AI Hack Playground](https://github.com/note-ai-inc/ink-ai-hack-playground)**: Es el nuevo Motor interactivo inteligente requerido para la Hackathon. Se encarga de procesar todos los trazos con reconocimiento de tinta, reemplazando a Excalidraw.
- **[Zustand](https://github.com/pmndrs/zustand)**: Manejador de estados globales de React.
- **[Replicate API](https://replicate.com/)**: Orquestador de nuestro generador de IA.

## 🛠️ Configuración Local

Sigue estos pasos para arrancar el proyecto en tu máquina:

1. **Clona y ve al directorio:**
   ```bash
   git clone <URL_DEL_REPO>
   cd clothive
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las Variables de Entorno (¡Importante!):**
   Copia el archivo `.env.example` y renómbralo a `.env`. Adentro, coloca tu token privado de Replicate para que la magia de IA funcione.
   ```bash
   cp .env.example .env
   ```
   > Obtén tu `REPLICATE_API_TOKEN` en [https://replicate.com/account/api-tokens](https://replicate.com/account/api-tokens).

4. **Arranca el entorno de desarrollo:**
   ```bash
   npm run dev
   ```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador y ¡empieza a diseñar!
