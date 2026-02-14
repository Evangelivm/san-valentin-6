import { useEffect, useRef } from "react";
import { Howl } from "howler";

export const useSounds = () => {
  const soundsRef = useRef<Record<string, Howl>>({});

  useEffect(() => {
    // Inicializar todos los sonidos
    soundsRef.current = {
      click: new Howl({
        src: ["/sounds/click.mp3"],
        volume: 0.5,
        preload: true,
      }),
      magic: new Howl({
        src: ["/sounds/magic.mp3"],
        volume: 0.6,
        preload: true,
      }),
      paperOpen: new Howl({
        src: ["/sounds/paper-open.mp3"],
        volume: 0.5,
        preload: true,
      }),
      whoosh: new Howl({
        src: ["/sounds/whoosh.mp3"],
        volume: 0.4,
        preload: true,
      }),
      celebration: new Howl({
        src: ["/sounds/celebration.mp3"],
        volume: 0.7,
        preload: true,
      }),
      heartbeat: new Howl({
        src: ["/sounds/heartbeat.mp3"],
        volume: 0, // Empieza en 0 para fade in
        loop: true,
        preload: true,
      }),
      sparkle: new Howl({
        src: ["/sounds/sparkle.mp3"],
        volume: 0.4,
        preload: true,
      }),
      explosion: new Howl({
        src: ["/sounds/explosion.mp3"],
        volume: 0.6,
        preload: true,
      }),
      success: new Howl({
        src: ["/sounds/success.mp3"],
        volume: 0.7,
        preload: true,
      }),
      song: new Howl({
        src: ["/sounds/song.mp3"],
        volume: 0, // Empieza en 0 para fade in
        loop: true, // Se repite en bucle
        preload: true,
      }),
    };

    // Cleanup
    return () => {
      Object.values(soundsRef.current).forEach((sound) => {
        sound.unload();
      });
    };
  }, []);

  const play = (soundName: keyof typeof soundsRef.current) => {
    const sound = soundsRef.current[soundName];
    if (sound) {
      sound.play();
    }
  };

  const stop = (soundName: keyof typeof soundsRef.current) => {
    const sound = soundsRef.current[soundName];
    if (sound) {
      sound.stop();
    }
  };

  const fadeOut = (soundName: keyof typeof soundsRef.current, duration: number = 1000) => {
    const sound = soundsRef.current[soundName];
    if (sound && sound.playing()) {
      // Obtener volumen actual
      const currentVolume = sound.volume();
      // Fade out desde volumen actual a 0
      sound.fade(currentVolume, 0, duration);
      // Detener después del fade
      setTimeout(() => {
        sound.stop();
        // Restaurar volumen original
        sound.volume(currentVolume);
      }, duration);
    }
  };

  const fadeIn = (soundName: keyof typeof soundsRef.current, targetVolume: number = 0.5, duration: number = 1000, startTime: number = 0) => {
    const sound = soundsRef.current[soundName];
    if (sound) {
      // Empezar en volumen 0
      sound.volume(0);
      const id = sound.play();
      // Saltar al tiempo de inicio si se especifica
      if (startTime > 0) {
        sound.seek(startTime, id);
      }
      // Fade in a volumen objetivo
      sound.fade(0, targetVolume, duration, id);
    }
  };

  const setVolume = (soundName: keyof typeof soundsRef.current, volume: number) => {
    const sound = soundsRef.current[soundName];
    if (sound) {
      sound.volume(volume);
    }
  };

  return { play, stop, fadeOut, fadeIn, setVolume };
};
