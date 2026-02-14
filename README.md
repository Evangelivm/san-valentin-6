# 💖 Invitación de San Valentín 💖

Una hermosa invitación web interactiva de San Valentín con animaciones complejas y efectos visuales impresionantes.

Este proyecto es una [Next.js](https://nextjs.org) app con animaciones avanzadas usando GSAP y efectos visuales personalizados.

## 🎨 Características

- ✨ Animaciones complejas con GSAP, Anime.js y CSS
- 💕 Efectos de partículas y confeti
- 🔊 **Efectos de sonido inmersivos con Howler.js**
- 📱 Diseño totalmente responsive
- 🎭 Experiencia interactiva paso a paso
- 🎨 Efectos visuales 3D y transiciones suaves
- 🌈 Animaciones de gradientes, flotación, rotación 3D y más

## 🚀 Personalización

Para personalizar los nombres en la invitación, crea un archivo `.env.local` en la raíz del proyecto con el siguiente contenido:

```env
NEXT_PUBLIC_DE=Tu Nombre
NEXT_PUBLIC_PARA=Nombre de tu Valentín
```

Por ejemplo:
```env
NEXT_PUBLIC_DE=Devy
NEXT_PUBLIC_PARA=Valeria
```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 🎭 Estructura de la Experiencia

La aplicación tiene 4 etapas interactivas:

1. **Intro**: Pantalla de bienvenida con animación de corazón y mensaje especial
2. **Sobre**: Sobre animado con efecto 3D que se puede abrir con un click
3. **Carta**: Carta con mensaje personalizado y animaciones de texto
4. **Aceptación**: Celebración con confeti y múltiples animaciones

## 🎨 Animaciones Disponibles

La aplicación incluye múltiples animaciones complejas CSS y GSAP:

### Animaciones CSS:
- **blob**: Movimiento orgánico de fondos con transformaciones
- **pulse-glow**: Resplandor pulsante con sombras
- **heartbeat**: Latido de corazón realista
- **shimmer**: Efecto de brillo deslizante
- **gradient**: Animación de gradientes de colores
- **float**: Flotación suave vertical
- **rotate-3d**: Rotación completa en 3D
- **wave**: Efecto de onda vertical
- **rainbow**: Cambio de colores tipo arcoíris con filtros
- **sparkle**: Efecto de destello con opacidad y rotación
- **bounce-rotate**: Rebote con rotación completa

### Animaciones GSAP:
- Transiciones 3D con perspectiva
- Efectos elásticos y de rebote
- Timelines complejas con múltiples elementos
- Partículas animadas dinámicamente
- Explosiones de corazones
- Confeti con canvas-confetti

## 🔊 Efectos de Sonido

La aplicación incluye 9 efectos de sonido para una experiencia inmersiva:

1. **Click** - Sonido de clic suave
2. **Magic** - Efecto mágico al iniciar
3. **Paper Open** - Sonido de papel al abrir el sobre
4. **Whoosh** - Viento al desaparecer el sobre
5. **Celebration** - Fanfarria de celebración
6. **Heartbeat** - Latido de corazón (loop en carta)
7. **Sparkle** - Destellos mágicos
8. **Explosion** - Explosión suave
9. **Success** - Sonido de éxito

**Configuración:** Consulta `public/sounds/README.md` para instrucciones detalladas sobre dónde descargar los archivos de audio.

## 🛠️ Tecnologías

- **Next.js 16** - Framework React con App Router
- **TypeScript** - Tipado estático
- **GSAP** - Librería de animaciones avanzadas
- **Anime.js** - Efectos de morphing y geometrías
- **Howler.js** - Sistema de audio avanzado
- **Canvas Confetti** - Efectos de confeti
- **Tailwind CSS 4** - Framework de estilos

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
