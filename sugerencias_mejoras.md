# 💡 Mejoras Sugeridas para Clothive

¡Hola equipo! Al revisar el proyecto de **Clothive**, armé esta lista de sugerencias de mejora. La idea es potenciar la app haciéndola más eficiente (evitando sobrecargas al backend) y más cómoda para los usuarios que quieran guardar sus diseños.

---

## 1. Implementación de Webhooks (En lugar del sistema de Polling actual)

### 🤔 El problema actual:
Para saber cuándo la Inteligencia Artificial (Replicate) termina de renderizar nuestra prenda, usamos un método llamado **"Polling"**.
Actualmente en nuestro hook `useGeneration.ts`, existe un ciclo (`setInterval`) configurado para **preguntarle repetidamente a nuestro propio servidor cada 1 segundo**: *"¿Ya está listo? ... ¿Ya está listo? ... ¿Ya está listo?"*.

Aunque esto funciona a escala pequeña, **tiene una desventaja:** si hay 10 personas usando la app al mismo tiempo, el servidor estaría procesando docenas de peticiones inútiles por segundo solo para ver si la IA terminó. Eso crea tráfico innecesario y puede ralentizar la app.

### ✅ La solución mecánica (Webhooks):
Para evitar ese gasto de procesamiento, la solución ideal en la industria es usar **"Webhooks"** (Ganchos web).

**¿Cómo funciona un Webhook de manera sencilla de entender?**
Imagínate que vas a una pizzería (que acá vendría a ser la IA). En lugar de pararte en el mostrador e interrumpir al pizzero preguntando cada segundo si tu pizza ya salió (*Polling*), el pizzero te dice: *"Dame tu número de teléfono. Siéntate tranquilo en tu mesa, yo te llamaré o enviaré un mensaje cuando tu pizza esté lista"*. Y tú simplemente esperas.

En nuestra app:
1. Mandas a crear la imagen y le pasas al proveedor (Replicate) una "URL especial", que es nuestra dirección del Webhook (nuestro "número de teléfono").
2. Replicate procesa gratis y en el fondo la imagen.
3. El frontend de React ya no consulta más nada, se queda esperando en reposo ("en la mesa").
4. Cuando Replicate termina la imagen, ellos solos ("el pizzero") golpean nuestra puerta (Webhooks/API) y nos entregan el resultado directamente. Ahorrándonos todas las peticiones puente del intervalo.

---

## 2. Botón de "Descargar JPG" en el Historial

### 🤔 El problema actual:
Generar una prenda desde tu boceto es increíble, pero una vez que está lista en el panel derecho del historial de **Zustand**, si el usuario quiere publicar ese diseño o mostrárselo a clientes, requiere usar "Click derecho > Guardar Imagen como..." lo cual puede ser un poco incómodo o confuso en dispositivos móviles.

### ✅ La solución:
Añadir una pequeña funcionalidad de botón `Descargar Diseño`.
1. Debajo o dentro del panel donde se muestran los resultados generados (`<Sidebar />` o `<HistoryList />`), podemos poner un ícono muy bonito de la librería **Lucide-React** que ya tenemos instalada (tipo la típica nube con la flechita hacia abajo).
2. Con una pequeña función en JavaScript (creando un enlace Blob o simplemente forzando la descarga local) permitiremos bajar instantáneamente el archivo renderizado (`.jpg` / `.png`) a la carpeta de descargas del usuario.

¡Estas son sugerencias clave para dar un salto en profesionalismo en nuestra app!

---

## 3. Sustitución de Excalidraw por Ink AI Playground (Requisito de la Hackathon)

### 🤔 El problema actual:
Originalmente, construimos el proyecto usando la librería genérica `Excalidraw` para el módulo del lienzo o "canvas" de prototipado. Sin embargo, para cumplir 100% con los requerimientos de la maratón de código en curso, es obligatorio emplear la tecnología fundacional de `ink-ai-hack-playground`.

### ✅ La solución arquitectónica:
Dado que este proyecto Ink AI no es un simple paquete instalable en npm, sino una aplicación de prototipado (construida en Vite) en sí misma, hemos diseñado un "trasplante de motor":
1. Clonamos y copiamos los archivos nativos de interacción y reconocimiento de forma (`canvas/`, `recognition/`, `hooks/`, etc.) hacia nuestra propia subcarpeta aislada (`src/components/ink-canvas/`).
2. Desconectamos Excalidraw retirando sus librerías de `package.json`.
3. Interceptamos el lienzo del Ink AI (mediante un API imperativo `exportToBase64`) para que, al tocar nuestro botón "Generar", la firma del dibujo sea enviada fluidamente hacia nuestra IA de moda (Replicate).
De este modo, se garantiza cumplir estrictamente las reglas de la Hackathon manteniendo (e incluso superando) la experiencia interactiva que la app ya poseía.
