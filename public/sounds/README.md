# 🔊 Efectos de Sonido para la Invitación de San Valentín

Esta carpeta debe contener los archivos de audio para la aplicación.

## 📋 Archivos Necesarios (9 sonidos):

Coloca los siguientes archivos de audio en esta carpeta:

1. **click.mp3** - Sonido de clic suave
2. **magic.mp3** - Sonido mágico/brillante
3. **paper-open.mp3** - Sonido de papel abriéndose
4. **whoosh.mp3** - Sonido de viento/movimiento rápido
5. **celebration.mp3** - Sonido de celebración/fanfarria
6. **heartbeat.mp3** - Sonido de latido de corazón (loop)
7. **sparkle.mp3** - Sonido de brillo/destello
8. **explosion.mp3** - Explosión suave/pop
9. **success.mp3** - Sonido de éxito/logro

---

## 🎵 Dónde Descargar Sonidos Gratuitos:

### Opción 1: Freesound.org (Recomendado)
https://freesound.org/

**Sugerencias de búsqueda:**
- "soft click" → click.mp3
- "magic sparkle" → magic.mp3 y sparkle.mp3
- "paper rustle" → paper-open.mp3
- "whoosh" → whoosh.mp3
- "celebration fanfare" → celebration.mp3
- "heartbeat" → heartbeat.mp3
- "pop explosion" → explosion.mp3
- "success chime" → success.mp3

### Opción 2: Mixkit.co
https://mixkit.co/free-sound-effects/

Categorías útiles:
- UI Sounds
- Celebration
- Nature
- Magic

### Opción 3: Pixabay
https://pixabay.com/sound-effects/

Busca por términos en inglés para mejores resultados.

### Opción 4: Zapsplat
https://www.zapsplat.com/

Requiere registro gratuito pero tiene excelente calidad.

---

## 🎼 Alternativa Rápida: Usar Sonidos Web

Si prefieres no descargar, puedes usar URLs de sonidos en línea. Edita el archivo `app/hooks/useSounds.ts` y cambia las rutas:

```typescript
src: ["https://ejemplo.com/tu-sonido.mp3"]
```

---

## ⚙️ Formatos Soportados:

- **.mp3** (Recomendado - mejor compatibilidad)
- **.ogg** (Alternativa)
- **.wav** (Mejor calidad pero archivos más grandes)
- **.m4a** (iOS/Safari)

**Consejo:** Howler.js soporta múltiples formatos como fallback:
```typescript
src: ["/sounds/click.mp3", "/sounds/click.ogg"]
```

---

## 🎚️ Ajustar Volúmenes:

Los volúmenes están configurados en `app/hooks/useSounds.ts`:

```typescript
click: new Howl({
  src: ["/sounds/click.mp3"],
  volume: 0.5,  // ← Ajusta entre 0.0 y 1.0
}),
```

---

## 📝 Licencias:

**IMPORTANTE:** Asegúrate de:
1. Usar sonidos con licencia Creative Commons o dominio público
2. Dar crédito al autor si es requerido
3. Verificar los términos de uso

---

## ✅ Verificar Instalación:

Una vez que tengas todos los archivos:

```
public/sounds/
├── click.mp3
├── magic.mp3
├── paper-open.mp3
├── whoosh.mp3
├── celebration.mp3
├── heartbeat.mp3
├── sparkle.mp3
├── explosion.mp3
└── success.mp3
```

Ejecuta la aplicación y disfruta los efectos de sonido! 🎉
