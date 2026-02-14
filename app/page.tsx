"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import { animate, stagger } from "animejs";
import { useSounds } from "./hooks/useSounds";

export default function ValentineInvitation() {
  const [stage, setStage] = useState<
    "intro" | "envelope" | "letter" | "accepted"
  >("intro");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // Obtener variables de entorno
  const deNombre = process.env.NEXT_PUBLIC_DE || "";
  const paraNombre = process.env.NEXT_PUBLIC_PARA || "";

  // Hook de sonidos
  const { play, stop, fadeOut, fadeIn } = useSounds();

  // Partículas de fondo con canvas mejoradas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      hue: number;
      shape: "circle" | "heart" | "star";
      rotation: number;
      rotationSpeed: number;

      constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 4 + 2;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * -1.5 - 0.5;
        this.opacity = Math.random() * 0.6 + 0.3;
        this.hue = Math.random() * 60 + 320; // Rosa a rojo
        this.shape = ["circle", "heart", "star"][
          Math.floor(Math.random() * 3)
        ] as any;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
      }

      update(width: number, height: number) {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.y < -10) {
          this.y = height + 10;
          this.x = Math.random() * width;
        }
        if (this.x < -10) this.x = width + 10;
        if (this.x > width + 10) this.x = -10;
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.rotation);
        context.globalAlpha = this.opacity;

        if (this.shape === "circle") {
          context.fillStyle = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`;
          context.beginPath();
          context.arc(0, 0, this.size, 0, Math.PI * 2);
          context.fill();
        } else if (this.shape === "heart") {
          // Dibujar corazón simple
          context.fillStyle = `hsla(${this.hue}, 100%, 60%, ${this.opacity})`;
          context.font = `${this.size * 3}px Arial`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText("♥", 0, 0);
        } else if (this.shape === "star") {
          // Dibujar estrella
          context.fillStyle = `hsla(${this.hue + 40}, 100%, 75%, ${this.opacity})`;
          context.font = `${this.size * 3}px Arial`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText("★", 0, 0);
        }

        context.restore();
      }
    }

    const particles: Particle[] = [];
    const particleCount =
      window.innerWidth < 640 ? 50 : window.innerWidth < 1024 ? 80 : 120;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(canvasWidth, canvasHeight));
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update(canvas.width, canvas.height);
        particle.draw(ctx);
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Efecto de cursor personalizado
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Animación de introducción
  useEffect(() => {
    if (stage === "intro") {
      const tl = gsap.timeline();

      // Animación más compleja del corazón
      tl.fromTo(
        ".intro-heart",
        {
          scale: 0,
          rotation: -180,
          y: -100,
          opacity: 0,
        },
        {
          scale: 1,
          rotation: 0,
          y: 0,
          opacity: 1,
          duration: 2,
          ease: "elastic.out(1, 0.5)",
        },
      )
        // Animación de texto con efecto 3D
        .fromTo(
          ".intro-text",
          {
            opacity: 0,
            y: 50,
            rotateX: 90,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
          "-=0.8",
        )
        // Animación continua del corazón con efecto de latido
        .to(".intro-heart", {
          scale: 1.2,
          rotation: 5,
          duration: 0.4,
          yoyo: true,
          repeat: -1,
          ease: "power2.inOut",
          repeatDelay: 0.2,
        })
        // Animación de resplandor de fondo
        .to(
          mainRef.current,
          {
            backgroundPosition: "200% 200%",
            duration: 8,
            repeat: -1,
            ease: "none",
          },
          0,
        );
    }
  }, [stage]);

  const startExperience = () => {
    // 🔊 Reproducir sonidos
    play("click");
    setTimeout(() => play("magic"), 200);

    const tl = gsap.timeline({
      onComplete: () => setStage("envelope"),
    });

    // Animación con Anime.js - Efecto de dispersión
    animate(".intro-text", {
      translateY: -100,
      opacity: 0,
      scale: 0.5,
      rotate: (target: any, index: number) => index * 45,
      delay: stagger(100),
      duration: 800,
      easing: "in-back",
    });

    // Animación del corazón con Anime.js
    animate(".intro-heart", {
      scale: [1, 3],
      rotate: 360,
      opacity: [1, 0],
      duration: 1000,
      easing: "in-expo",
    });

    tl.to(".intro-container", {
      scale: 0,
      opacity: 0,
      duration: 0.8,
      ease: "back.in(2)",
    });
  };

  const openEnvelope = () => {
    if (stage !== "envelope") return;

    // 🔊 Reproducir sonidos
    play("click");
    setTimeout(() => play("paperOpen"), 300);
    setTimeout(() => play("whoosh"), 800);

    const tl = gsap.timeline({
      onComplete: () => setStage("letter"),
    });

    // Animación compleja del sobre abriéndose
    tl.to(".envelope-flap", {
      rotateX: 180,
      duration: 1.5,
      ease: "power2.inOut",
    })
      // Efecto de brillo al abrir - ahora mueve todo el contenedor
      .to(
        ".envelope-container",
        {
          scale: 1.15,
          rotation: 2,
          duration: 0.3,
          ease: "power2.out",
        },
        "-=0.5",
      )
      .to(".envelope-container", {
        scale: 0.95,
        rotation: -2,
        duration: 0.25,
        ease: "power2.inOut",
      })
      .to(".envelope-container", {
        scale: 1.05,
        rotation: 0,
        duration: 0.2,
        ease: "power2.out",
      })
      // Partículas que salen del sobre
      .add(() => {
        for (let i = 0; i < 15; i++) {
          const particle = document.createElement("div");
          particle.innerHTML = ["✨", "💫", "⭐", "💖", "💕"][
            Math.floor(Math.random() * 5)
          ];
          particle.className = "absolute text-2xl pointer-events-none z-50";
          const envelopeEl = document.querySelector(".envelope-container");
          if (envelopeEl) {
            const rect = envelopeEl.getBoundingClientRect();
            particle.style.left = `${rect.left + rect.width / 2}px`;
            particle.style.top = `${rect.top + rect.height / 2}px`;
            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 15;
            const distance = 150 + Math.random() * 100;
            gsap.to(particle, {
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance - 50,
              rotation: Math.random() * 360,
              scale: 0,
              opacity: 0,
              duration: 1 + Math.random() * 0.5,
              ease: "power2.out",
              onComplete: () => particle.remove(),
            });
          }
        }
      })
      // Desaparición de toda la envoltura con efecto 3D
      .to(".envelope-wrapper", {
        scale: 0.5,
        opacity: 0,
        rotateY: 360,
        duration: 0.8,
        ease: "back.in(2)",
      });
  };

  useEffect(() => {
    if (stage === "envelope") {
      // Animación especial del sobre con Anime.js
      animate(".envelope-wrapper", {
        scale: [0, 1],
        opacity: [0, 1],
        rotate: [180, 0],
        duration: 1500,
        easing: "out-elastic(1, .6)",
      });

      // Animación de las líneas decorativas del sobre
      animate(".envelope-body > div:last-child > div", {
        scaleX: [0, 1],
        delay: stagger(200, { start: 800 }),
        duration: 600,
        easing: "out-quad",
      });
    }

    if (stage === "letter") {
      // 🔊 Reproducir sonidos
      play("sparkle");
      // 🎵 Iniciar música con fade in desde 0:46
      setTimeout(() => fadeIn("song", 0.3, 2000, 46), 300);
      // Heartbeat con fade in suave
      setTimeout(() => fadeIn("heartbeat", 0.3, 2000), 1000);

      const tl = gsap.timeline();

      // Animación compleja de entrada de la carta
      tl.fromTo(
        ".letter-container",
        {
          rotateY: -90,
          opacity: 0,
          z: -500,
          scale: 0.5,
        },
        {
          rotateY: 0,
          opacity: 1,
          z: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
        },
      )
        // Animación de los corazones del encabezado
        .fromTo(
          ".letter-header",
          {
            scale: 0,
            rotation: -360,
            y: -50,
          },
          {
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 1.2,
            ease: "elastic.out(1, 0.5)",
          },
        )
        // Efecto de flotación continua en los corazones
        .to(
          ".letter-header span",
          {
            y: -10,
            duration: 1,
            stagger: 0.2,
            yoyo: true,
            repeat: -1,
            ease: "power1.inOut",
          },
          "-=0.5",
        )
        // Animación de las líneas con efecto 3D
        .fromTo(
          ".letter-line",
          {
            opacity: 0,
            x: -100,
            rotateY: 90,
            z: -100,
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            z: 0,
            duration: 1,
            stagger: 0.12,
            ease: "back.out(1.7)",
          },
        )
        // Animación del botón con múltiples efectos
        .fromTo(
          ".accept-button",
          {
            scale: 0,
            rotation: 180,
            y: 100,
            opacity: 0,
          },
          {
            scale: 1,
            rotation: 0,
            y: 0,
            opacity: 1,
            duration: 1.5,
            ease: "elastic.out(1, 0.3)",
          },
        )
        // Pulso continuo del botón
        .to(
          ".accept-button button",
          {
            scale: 1.05,
            duration: 0.8,
            yoyo: true,
            repeat: -1,
            ease: "power1.inOut",
          },
          "-=0.5",
        );

      // Corazones que caen
      const isMobile = window.innerWidth < 640;
      const interval = setInterval(
        () => {
          createFallingHeart();
        },
        isMobile ? 500 : 300,
      );

      setTimeout(() => clearInterval(interval), 10000);

      // Anime.js - Efectos adicionales en la carta
      setTimeout(() => {
        animate(".letter-line", {
          color: [
            { value: "#1f2937" },
            { value: "#dc2626" },
            { value: "#1f2937" },
          ],
          duration: 3000,
          delay: stagger(300, { start: 2000 }),
          loop: false,
          easing: "inOut-quad",
        });
      }, 2000);
    }
  }, [stage]);

  const createFallingHeart = () => {
    const heart = document.createElement("div");
    heart.innerHTML = ["❤️", "💕", "💖", "💝", "💗"][
      Math.floor(Math.random() * 5)
    ];
    const isMobile = window.innerWidth < 640;
    heart.className = `absolute ${isMobile ? "text-2xl" : "text-3xl md:text-4xl"} pointer-events-none z-50`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = "-50px";
    document.body.appendChild(heart);

    gsap.to(heart, {
      y: window.innerHeight + 100,
      x: `+=${(Math.random() - 0.5) * (isMobile ? 100 : 200)}`,
      rotation: Math.random() * 720 - 360,
      opacity: 0,
      duration: 3 + Math.random() * 2,
      ease: "power1.in",
      onComplete: () => heart.remove(),
    });
  };

  const handleAccept = () => {
    const button = document.querySelector(".accept-button button");
    if (!button) return;

    // Deshabilitar el botón durante la animación
    (button as HTMLButtonElement).disabled = true;

    // 🔊 FADEOUT SUAVE del latido del corazón
    fadeOut("heartbeat", 800);

    // 🔊 MEGA EXPLOSIÓN DE SONIDOS
    play("click");
    setTimeout(() => play("explosion"), 100);
    setTimeout(() => play("celebration"), 300);
    setTimeout(() => play("success"), 800);
    setTimeout(() => play("sparkle"), 1200);

    // Crear explosión de corazones desde el botón
    const buttonRect = button.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;

    // 1. ONDA EXPANSIVA con múltiples anillos
    for (let ring = 0; ring < 3; ring++) {
      const wave = document.createElement("div");
      wave.className = "absolute pointer-events-none z-40";
      wave.style.left = `${centerX}px`;
      wave.style.top = `${centerY}px`;
      wave.style.width = "20px";
      wave.style.height = "20px";
      wave.style.borderRadius = "50%";
      wave.style.border = `3px solid rgba(236, 72, 153, ${0.8 - ring * 0.2})`;
      wave.style.transform = "translate(-50%, -50%)";
      document.body.appendChild(wave);

      gsap.to(wave, {
        width: 800,
        height: 800,
        opacity: 0,
        duration: 1.5,
        delay: ring * 0.2,
        ease: "power2.out",
        onComplete: () => wave.remove(),
      });
    }

    // 2. EXPLOSIÓN DE CORAZONES en espiral
    const heartCount = 40; // Más corazones
    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement("div");
      heart.innerHTML = ["❤️", "💕", "💖", "💝", "💗", "💓", "💘", "💞"][
        Math.floor(Math.random() * 8)
      ];
      heart.className = "absolute text-4xl pointer-events-none z-50";
      heart.style.left = `${centerX}px`;
      heart.style.top = `${centerY}px`;
      document.body.appendChild(heart);

      // Espiral de corazones
      const angle = (Math.PI * 2 * i) / heartCount;
      const spiralFactor = i / heartCount;
      const velocity = 150 + spiralFactor * 300;
      const tx = Math.cos(angle + spiralFactor * Math.PI * 4) * velocity;
      const ty = Math.sin(angle + spiralFactor * Math.PI * 4) * velocity;

      gsap.to(heart, {
        x: tx,
        y: ty,
        rotation: Math.random() * 1080 - 540, // Más rotación
        scale: 0,
        opacity: 0,
        duration: 1.5 + Math.random() * 0.8,
        ease: "power3.out",
        onComplete: () => heart.remove(),
      });
    }

    // 3. ESTRELLAS GIRATORIAS
    for (let i = 0; i < 15; i++) {
      const star = document.createElement("div");
      star.innerHTML = ["✨", "⭐", "🌟", "💫"][Math.floor(Math.random() * 4)];
      star.className = "absolute text-3xl pointer-events-none z-50";
      star.style.left = `${centerX}px`;
      star.style.top = `${centerY}px`;
      document.body.appendChild(star);

      const angle = (Math.PI * 2 * i) / 15;
      const radius = 100 + Math.random() * 150;

      gsap.to(star, {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        rotation: 720,
        scale: 2,
        opacity: 0,
        duration: 1.2,
        delay: Math.random() * 0.3,
        ease: "power2.out",
        onComplete: () => star.remove(),
      });
    }

    // 4. PARTÍCULAS DE LUZ brillantes
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("div");
      particle.className = "absolute pointer-events-none z-45";
      particle.style.left = `${centerX}px`;
      particle.style.top = `${centerY}px`;
      particle.style.width = "8px";
      particle.style.height = "8px";
      particle.style.borderRadius = "50%";
      particle.style.background = `radial-gradient(circle, ${
        ["#ff0080", "#ff69b4", "#ff1493", "#ffd700", "#ffffff"][
          Math.floor(Math.random() * 5)
        ]
      }, transparent)`;
      particle.style.boxShadow = "0 0 10px currentColor";
      document.body.appendChild(particle);

      const angle = Math.random() * Math.PI * 2;
      const velocity = 100 + Math.random() * 300;

      gsap.to(particle, {
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity,
        scale: Math.random() * 2,
        opacity: 0,
        duration: 1 + Math.random() * 0.5,
        ease: "power1.out",
        onComplete: () => particle.remove(),
      });
    }

    // 5. ANIME.JS - Morfología de formas geométricas
    const shapes = ["circle", "square", "triangle"];
    for (let i = 0; i < 20; i++) {
      const shape = document.createElement("div");
      shape.className = "absolute pointer-events-none z-45 anime-shape";
      shape.style.left = `${centerX}px`;
      shape.style.top = `${centerY}px`;
      shape.style.width = "20px";
      shape.style.height = "20px";
      const shapeType = shapes[Math.floor(Math.random() * shapes.length)];

      if (shapeType === "circle") {
        shape.style.borderRadius = "50%";
      } else if (shapeType === "triangle") {
        shape.style.clipPath = "polygon(50% 0%, 0% 100%, 100% 100%)";
      }

      shape.style.background = ["#ff0080", "#ff69b4", "#ffd700", "#ffffff"][
        Math.floor(Math.random() * 4)
      ];
      document.body.appendChild(shape);

      // Anime.js con efectos de morphing
      animate(shape, {
        translateX: (Math.random() - 0.5) * 400,
        translateY: (Math.random() - 0.5) * 400,
        scale: [
          { value: 2, duration: 300 },
          { value: 0, duration: 700 },
        ],
        rotate: Math.random() * 720,
        opacity: [
          { value: 1, duration: 200 },
          { value: 0, duration: 800 },
        ],
        borderRadius: shapeType === "square" ? ["0%", "50%"] : "50%",
        easing: "out-expo",
        duration: 1500,
        complete: () => shape.remove(),
      });
    }

    // 6. ANIME.JS - Texto flotante "LOVE"
    const loveTexts = ["💕", "LOVE", "💖", "AMOR", "💝"];
    loveTexts.forEach((text, index) => {
      const textEl = document.createElement("div");
      textEl.textContent = text;
      textEl.className = "absolute pointer-events-none z-50 font-bold text-3xl";
      textEl.style.left = `${centerX}px`;
      textEl.style.top = `${centerY}px`;
      textEl.style.color = "#ff0080";
      textEl.style.textShadow = "0 0 10px rgba(255, 0, 128, 0.8)";
      document.body.appendChild(textEl);

      animate(textEl, {
        translateY: -200 - index * 30,
        translateX: (Math.random() - 0.5) * 200,
        scale: [1, 2.5, 0],
        opacity: [0, 1, 1, 0],
        rotate: (Math.random() - 0.5) * 180,
        easing: "out-cubic",
        duration: 2000,
        delay: index * 100,
        complete: () => textEl.remove(),
      });
    });

    // 7. ANIME.JS - Líneas de energía radiales
    for (let i = 0; i < 12; i++) {
      const line = document.createElement("div");
      line.className = "absolute pointer-events-none z-40";
      line.style.left = `${centerX}px`;
      line.style.top = `${centerY}px`;
      line.style.width = "4px";
      line.style.height = "100px";
      line.style.background =
        "linear-gradient(to bottom, #ff0080, transparent)";
      line.style.transformOrigin = "top center";
      document.body.appendChild(line);

      animate(line, {
        rotate: (360 / 12) * i,
        scaleY: [0, 3, 0],
        opacity: [0, 1, 0],
        easing: "out-expo",
        duration: 1200,
        delay: 300,
        complete: () => line.remove(),
      });
    }

    // Animación del botón - MUCHO MÁS DRAMÁTICA
    const tl = gsap.timeline({
      onComplete: () => {
        setStage("accepted");

        // MEGA CONFETI MEJORADO - Múltiples explosiones
        const duration = 6000;
        const animationEnd = Date.now() + duration;
        const colors = [
          "#ff0080",
          "#ff0000",
          "#ff69b4",
          "#ff1493",
          "#ffffff",
          "#ffd700",
          "#ff6b9d",
          "#c71585",
        ];

        const randomInRange = (min: number, max: number) =>
          Math.random() * (max - min) + min;

        const megaConfetti = () => {
          const particleCount = 80; // Más partículas

          // Explosión desde múltiples puntos
          const positions = [
            { x: 0.1, y: 0.2 },
            { x: 0.3, y: 0.1 },
            { x: 0.5, y: 0.0 },
            { x: 0.7, y: 0.1 },
            { x: 0.9, y: 0.2 },
          ];

          positions.forEach((pos) => {
            confetti({
              particleCount: particleCount / positions.length,
              startVelocity: 40,
              spread: 360,
              ticks: 80,
              zIndex: 0,
              origin: { x: pos.x, y: pos.y },
              colors,
              gravity: 1.5,
              scalar: 1.2,
            });
          });

          // Confeti especial en forma de corazones
          confetti({
            particleCount: 30,
            startVelocity: 25,
            spread: 360,
            origin: { x: 0.5, y: 0.5 },
            colors: ["#ff0080", "#ff69b4", "#ff1493"],
            shapes: ["circle"],
            scalar: 2,
          });

          if (Date.now() < animationEnd) {
            requestAnimationFrame(megaConfetti);
          }
        };

        megaConfetti();

        // Animación de aceptación con efectos adicionales
        gsap.fromTo(
          ".accepted-container",
          { scale: 0, rotation: -180, y: 100 },
          {
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 1.8,
            ease: "elastic.out(1, 0.4)",
          },
        );

        gsap.fromTo(
          ".accepted-emoji",
          { scale: 0, rotation: -360 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(4)",
            delay: 0.6,
          },
        );

        // Efecto de flash blanco
        const flash = document.createElement("div");
        flash.className = "fixed inset-0 bg-white pointer-events-none z-50";
        document.body.appendChild(flash);
        gsap.fromTo(
          flash,
          { opacity: 0.8 },
          {
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            onComplete: () => flash.remove(),
          },
        );
      },
    });

    // Secuencia de animación del botón - MÁS COMPLEJA
    tl
      // Latido inicial
      .to(button, {
        scale: 1.2,
        duration: 0.1,
        ease: "power2.out",
      })
      .to(button, {
        scale: 0.9,
        duration: 0.1,
        ease: "power2.in",
      })
      .to(button, {
        scale: 1.3,
        duration: 0.1,
        ease: "power2.out",
      })
      // Sacudida enérgica
      .to(button, {
        rotation: 10,
        duration: 0.05,
        ease: "power1.inOut",
      })
      .to(button, {
        rotation: -10,
        duration: 0.05,
        ease: "power1.inOut",
      })
      .to(button, {
        rotation: 10,
        duration: 0.05,
        ease: "power1.inOut",
      })
      .to(button, {
        rotation: -10,
        duration: 0.05,
        ease: "power1.inOut",
      })
      .to(button, {
        rotation: 0,
        scale: 1.6,
        duration: 0.15,
        ease: "power2.out",
      })
      // Pulso de energía
      .to(button, {
        scale: 1.8,
        boxShadow: "0 0 60px rgba(236, 72, 153, 1)",
        duration: 0.2,
        ease: "power2.out",
      })
      // Explosión final
      .to(button, {
        scale: 4,
        opacity: 0,
        rotation: 720,
        filter: "blur(10px)",
        duration: 0.8,
        ease: "power3.in",
      })
      .to(
        ".letter-container",
        {
          scale: 0,
          opacity: 0,
          rotation: -360,
          filter: "blur(20px)",
          duration: 0.6,
          ease: "power3.in",
        },
        "-=0.5",
      );
  };

  return (
    <div
      ref={mainRef}
      className="relative min-h-screen bg-gradient-to-br from-pink-200 via-red-100 to-purple-200 overflow-hidden"
    >
      {/* Canvas de partículas mejorado con corazones y estrellas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Cursor personalizado - solo en desktop */}
      <div
        ref={cursorRef}
        className="hidden md:block fixed w-8 h-8 pointer-events-none z-50 mix-blend-difference"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <div className="w-full h-full bg-white rounded-full opacity-50" />
      </div>

      {/* Fondo animado con gradientes */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl animate-blob" />
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-red-400 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/2 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        {/* INTRO */}
        {stage === "intro" && (
          <div className="intro-container text-center px-4">
            <div className="intro-heart text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-6 sm:mb-8">
              ❤️
            </div>
            <h1 className="intro-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-red-600 to-purple-600 mb-3 sm:mb-4 px-4">
              Algo Especial
            </h1>
            <p className="intro-text text-lg sm:text-xl md:text-2xl text-gray-700 mb-6 sm:mb-8 px-4">
              Te espera un mensaje del corazón
            </p>
            <button
              onClick={startExperience}
              className="intro-text px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-pink-500 to-red-600 text-white font-bold text-lg sm:text-xl rounded-full shadow-2xl transform transition-all hover:scale-110 hover:shadow-pink-500/50 active:scale-95"
            >
              Descubrir ✨
            </button>
          </div>
        )}

        {/* SOBRE */}
        {stage === "envelope" && (
          <div
            className="envelope-wrapper cursor-pointer px-4"
            onClick={openEnvelope}
            style={{ perspective: "1000px" }}
          >
            <div
              className="envelope-container relative w-[280px] h-[196px] sm:w-[350px] sm:h-[245px] md:w-[400px] md:h-[280px] mx-auto"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Cuerpo del sobre */}
              <div className="envelope-body absolute inset-0 bg-gradient-to-br from-red-500 via-pink-500 to-red-600 rounded-xl sm:rounded-2xl shadow-2xl animate-gradient">
                {/* Decoraciones del sobre */}
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4 text-white text-3xl sm:text-5xl md:text-6xl opacity-20 animate-float">
                  ❤️
                </div>
                <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 text-white text-3xl sm:text-5xl md:text-6xl opacity-20 animate-wave delay-200">
                  💕
                </div>

                {/* Líneas decorativas */}
                <div className="absolute top-1/2 left-4 right-4 sm:left-8 sm:right-8 transform -translate-y-1/2">
                  <div className="h-0.5 bg-white opacity-30 mb-2 sm:mb-3" />
                  <div className="h-0.5 bg-white opacity-30 mb-2 sm:mb-3" />
                  <div className="h-0.5 bg-white opacity-30" />
                </div>
              </div>

              {/* Tapa del sobre */}
              <div
                className="envelope-flap absolute top-0 left-0 right-0 h-[112px] sm:h-[140px] md:h-[160px] bg-gradient-to-br from-red-600 via-pink-600 to-red-700 shadow-xl"
                style={{
                  clipPath: "polygon(0 0, 50% 70%, 100% 0)",
                  transformStyle: "preserve-3d",
                  transformOrigin: "top center",
                }}
              >
                {/* Sello en la tapa */}
                <div className="absolute top-3 right-4 sm:top-5 sm:right-6 md:top-6 md:right-8 w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center text-xl sm:text-2xl md:text-3xl shadow-lg animate-bounce">
                  💌
                </div>
              </div>

              {/* Brillo del sobre */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent opacity-20 rounded-xl sm:rounded-2xl" />
            </div>

            {/* Texto Para/De - ABAJO del sobre */}
            <div className="envelope-text text-center mt-4 sm:mt-6">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-purple-600">
                Para: {paraNombre}
              </p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-purple-600">
                De: {deNombre}
              </p>
            </div>

            {/* Instrucción */}
            <div className="envelope-instruction text-center mt-3 sm:mt-4">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-red-600 animate-pulse px-4">
                Click para abrir 💝
              </p>
            </div>
          </div>
        )}

        {/* CARTA */}
        {stage === "letter" && (
          <div
            className="letter-container w-full max-w-[95%] sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto px-4"
            style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
          >
            <div className="bg-gradient-to-br from-white via-pink-50 to-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 lg:p-12 border-2 sm:border-4 border-pink-200">
              {/* Decoración superior */}
              <div className="flex justify-center mb-4 sm:mb-6 md:mb-8">
                <div className="letter-header flex gap-1 sm:gap-2 text-3xl sm:text-4xl md:text-5xl">
                  <span>💕</span>
                  <span>💖</span>
                  <span>💕</span>
                </div>
              </div>

              <div className="text-center space-y-4 sm:space-y-5 md:space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-red-600 to-purple-600 mb-4 sm:mb-6 md:mb-8 animate-gradient">
                  Para {paraNombre} 💖
                </h1>

                <div className="space-y-3 sm:space-y-4 md:space-y-5 text-gray-800 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
                  <p className="letter-line font-semibold text-base sm:text-lg md:text-xl lg:text-2xl text-red-500">
                    🌹 Mi hermosa {paraNombre}, este San Valentín quiero
                    preguntarte algo especial... 🌹
                  </p>
                  <p className="letter-line">
                    Desde que estás en mi vida, cada día es más especial.
                  </p>
                  <p className="letter-line">
                    Tu sonrisa ilumina mis días, tu voz es mi canción favorita,
                  </p>
                  <p className="letter-line">
                    y cada momento a tu lado es un regalo que atesoro.
                  </p>
                  <p className="letter-line text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-600 my-4 sm:my-6 md:my-8 animate-gradient">
                    {paraNombre}, ¿Quieres ser mi Valentín? 💝
                  </p>
                  <p className="letter-line">
                    Me encantaría pasar este día tan especial juntos,
                  </p>
                  <p className="letter-line">
                    creando recuerdos hermosos que guardemos para siempre.
                  </p>
                  <p className="letter-line text-lg sm:text-xl md:text-2xl font-semibold text-purple-600 mt-4 sm:mt-6 md:mt-8">
                    Con todo mi amor para ti, {paraNombre}... 💕
                    <br />
                    <span className="text-sm sm:text-base md:text-lg text-red-500 mt-2 inline-block">
                      - {deNombre}
                    </span>
                  </p>
                </div>

                <div className="accept-button mt-6 sm:mt-8 md:mt-10 lg:mt-12">
                  <button
                    onClick={handleAccept}
                    className="group relative px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-12 lg:py-6 bg-gradient-to-r from-pink-500 via-red-500 to-purple-600 text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl rounded-full shadow-2xl transform transition-all hover:scale-110 hover:shadow-pink-500/50 active:scale-95 overflow-hidden animate-pulse-glow disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <span>¡Sí, Acepto!</span>
                      <span className="animate-heartbeat">💕</span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-red-400 to-purple-500 opacity-0 group-hover:opacity-50 blur-xl animate-shimmer" />
                  </button>
                </div>
              </div>

              {/* Decoración inferior */}
              <div className="flex justify-center mt-4 sm:mt-6 md:mt-8 gap-2 sm:gap-3 text-2xl sm:text-3xl md:text-4xl opacity-50">
                <span className="animate-wave">🌹</span>
                <span className="animate-bounce-rotate delay-200">💐</span>
                <span className="animate-wave delay-400">🌹</span>
              </div>
            </div>
          </div>
        )}

        {/* ACEPTADO */}
        {stage === "accepted" && (
          <div className="accepted-container text-center space-y-4 sm:space-y-6 md:space-y-8 px-4">
            <div className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl mb-4 sm:mb-6 md:mb-8">
              <div className="flex gap-2 sm:gap-3 md:gap-4 justify-center">
                <span className="accepted-emoji animate-bounce-rotate">💖</span>
                <span className="accepted-emoji animate-sparkle delay-200">
                  ✨
                </span>
                <span className="accepted-emoji animate-bounce-rotate delay-400">
                  💖
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-red-600 to-purple-600 animate-gradient px-4">
              ¡{paraNombre} Será Mi Valentín! 🎉
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-red-600 font-bold px-4 animate-float">
              ¡Este será el mejor San Valentín juntos!
            </p>

            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl flex gap-3 sm:gap-4 md:gap-5 lg:gap-6 justify-center mt-6 sm:mt-8 md:mt-10 lg:mt-12">
              <span className="accepted-emoji animate-wave">💕</span>
              <span className="accepted-emoji animate-bounce-rotate delay-100">
                💖
              </span>
              <span className="accepted-emoji animate-wave delay-200">💝</span>
              <span className="accepted-emoji animate-bounce-rotate delay-300">
                💗
              </span>
              <span className="accepted-emoji animate-wave delay-400">💓</span>
            </div>

            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-purple-700 font-semibold mt-4 sm:mt-6 md:mt-8 px-4 animate-rainbow">
              Te amo muchísimo 💕✨🌹
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }
        @keyframes pulse-glow {
          0%,
          100% {
            box-shadow:
              0 0 20px rgba(236, 72, 153, 0.5),
              0 0 40px rgba(236, 72, 153, 0.3),
              0 20px 60px rgba(0, 0, 0, 0.3);
          }
          50% {
            box-shadow:
              0 0 30px rgba(236, 72, 153, 0.8),
              0 0 60px rgba(236, 72, 153, 0.5),
              0 20px 60px rgba(0, 0, 0, 0.3);
          }
        }
        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          10% {
            transform: scale(1.3);
          }
          20% {
            transform: scale(1);
          }
          30% {
            transform: scale(1.3);
          }
          40% {
            transform: scale(1);
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(5deg);
          }
          66% {
            transform: translateY(10px) rotate(-5deg);
          }
        }
        @keyframes rotate-3d {
          0% {
            transform: rotateY(0deg) rotateX(0deg);
          }
          25% {
            transform: rotateY(90deg) rotateX(10deg);
          }
          50% {
            transform: rotateY(180deg) rotateX(0deg);
          }
          75% {
            transform: rotateY(270deg) rotateX(-10deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(0deg);
          }
        }
        @keyframes wave {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-15px) scale(1.1);
          }
        }
        @keyframes rainbow {
          0% {
            filter: hue-rotate(0deg) brightness(1);
          }
          25% {
            filter: hue-rotate(90deg) brightness(1.2);
          }
          50% {
            filter: hue-rotate(180deg) brightness(1);
          }
          75% {
            filter: hue-rotate(270deg) brightness(1.2);
          }
          100% {
            filter: hue-rotate(360deg) brightness(1);
          }
        }
        @keyframes sparkle {
          0%,
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
          50% {
            opacity: 0.3;
            transform: scale(0.5) rotate(180deg);
          }
        }
        @keyframes bounce-rotate {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(360deg);
          }
        }
        @keyframes glow-pulse {
          0%,
          100% {
            filter: brightness(1) drop-shadow(0 0 5px currentColor);
          }
          50% {
            filter: brightness(1.5) drop-shadow(0 0 20px currentColor);
          }
        }
        .anime-shape {
          will-change: transform, opacity;
        }
        .letter-line {
          will-change: color;
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .animate-heartbeat {
          display: inline-block;
          animation: heartbeat 1.5s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-rotate-3d {
          animation: rotate-3d 10s linear infinite;
        }
        .animate-wave {
          animation: wave 2s ease-in-out infinite;
        }
        .animate-rainbow {
          animation: rainbow 5s linear infinite;
        }
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
        .animate-bounce-rotate {
          animation: bounce-rotate 3s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}
