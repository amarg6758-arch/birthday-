(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  if (!cfg) return;

  // Populate static text from config
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  };

  document.title = `${cfg.recipientName} — The Birthday Edition`;

  setText("cover-eyebrow", cfg.cover.eyebrow);
  setText("cover-headline", cfg.cover.headline);
  setText("cover-subtext", cfg.cover.subtext);
  setText("cover-recipient", `For ${cfg.recipientName}`);
  setText("open-btn-label", cfg.cover.buttonText);

  setText("edition-label", cfg.editionLabel);
  setText("birthday-date", cfg.birthdayDate);

  setText("hero-kicker", cfg.hero.kicker);
  setText("hero-title-prefix", cfg.hero.titlePrefix);
  setText("hero-recipient", cfg.recipientName);
  setText("hero-subtitle", cfg.hero.subtitle);

  setText("letter-section-title", cfg.letter.sectionTitle);
  setText("letter-salutation-prefix", cfg.letter.salutation);
  setText("letter-recipient-name", cfg.recipientName);
  setText("letter-closing", cfg.letter.closing);
  setText("letter-signature", cfg.letter.signature);
  setText("footer-signoff", `Crafted for ${cfg.recipientName} · ${cfg.senderName}`);

  // Render letter paragraphs
  const letterBody = document.getElementById("letter-body");
  if (letterBody && Array.isArray(cfg.letter.paragraphs)) {
    letterBody.innerHTML = "";
    cfg.letter.paragraphs.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      letterBody.appendChild(p);
    });
  }

  // Render flip cards
  setText("admire-eyebrow", cfg.admire.eyebrow);
  setText("admire-title", cfg.admire.title);
  setText("admire-hint", cfg.admire.hint);

  const admireGrid = document.getElementById("admire-grid");
  if (admireGrid && Array.isArray(cfg.admire.cards)) {
    admireGrid.innerHTML = "";
    cfg.admire.cards.forEach((card) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "flip-card";
      button.setAttribute("aria-pressed", "false");

      const inner = document.createElement("div");
      inner.className = "flip-card-inner";

      const front = document.createElement("div");
      front.className = "flip-face flip-face-front";
      front.innerHTML = `
        <span class="card-roman"></span>
        <h3 class="card-front-title"></h3>
        <span class="card-tap-note">Tap to turn</span>
      `;
      front.querySelector(".card-roman").textContent = card.roman;
      front.querySelector(".card-front-title").textContent = card.frontTitle;

      const back = document.createElement("div");
      back.className = "flip-face flip-face-back";
      back.innerHTML = `
        <span class="card-roman"></span>
        <p class="card-back-text"></p>
        <span class="card-tap-note">Tap to return</span>
      `;
      back.querySelector(".card-roman").textContent = card.roman;
      back.querySelector(".card-back-text").textContent = card.backText;

      inner.appendChild(front);
      inner.appendChild(back);
      button.appendChild(inner);

      button.addEventListener("click", () => {
        const flipped = button.classList.toggle("is-flipped");
        button.setAttribute("aria-pressed", String(flipped));
      });

      admireGrid.appendChild(button);
    });
  }

  // Render gallery frames
  setText("gallery-eyebrow", cfg.gallery.eyebrow);
  setText("gallery-title", cfg.gallery.title);

  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid && Array.isArray(cfg.gallery.items)) {
    galleryGrid.innerHTML = "";
    cfg.gallery.items.forEach((item) => {
      const figure = document.createElement("figure");
      figure.className = "moment-frame";

      const media = document.createElement("div");
      media.className = "moment-media";

      const renderPlaceholder = () => {
        media.innerHTML = `
          <div class="moment-placeholder">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="1.5" stroke="currentColor" stroke-width="1.1"/>
              <circle cx="8.5" cy="9.5" r="1.5" stroke="currentColor" stroke-width="1.1"/>
              <path d="M4 17l4.8-4.8a1.2 1.2 0 0 1 1.7 0L14 15.7l2.1-2.1a1.2 1.2 0 0 1 1.7 0L20 15.8" stroke="currentColor" stroke-width="1.1"/>
            </svg>
            <span class="moment-placeholder-title">A memory waiting here</span>
            <span class="moment-placeholder-hint">Add photo in config.js</span>
          </div>
        `;
      };

      if (item.imageSrc && item.imageSrc.trim() !== "") {
        const img = document.createElement("img");
        img.src = item.imageSrc;
        img.alt = item.caption || "Birthday memory";
        img.loading = "lazy";
        img.addEventListener("error", renderPlaceholder);
        media.appendChild(img);
      } else {
        renderPlaceholder();
      }

      const meta = document.createElement("figcaption");
      meta.className = "moment-meta";
      meta.innerHTML = `<span class="moment-tag"></span><p class="moment-caption"></p>`;
      meta.querySelector(".moment-tag").textContent = item.tag;
      meta.querySelector(".moment-caption").textContent = item.caption;

      figure.appendChild(media);
      figure.appendChild(meta);
      galleryGrid.appendChild(figure);
    });
  }

  // Music & Vibe section text
  if (cfg.music) {
    setText("music-eyebrow", cfg.music.eyebrow);
    setText("music-title", cfg.music.title);
    setText("music-subtitle", cfg.music.subtitle);
    setText("music-track-title", cfg.music.trackTitle);
    setText("music-artist", cfg.music.artist);
  }

  // Wish & candle section text
  setText("wish-eyebrow", cfg.wish.eyebrow);
  setText("wish-title", cfg.wish.title);
  setText("wish-instruction", cfg.wish.instruction);
  setText("wish-btn", cfg.wish.buttonText);
  setText("wish-revealed-title", cfg.wish.revealedTitle);
  setText("wish-revealed-message", cfg.wish.revealedMessage);

  // Pink Rose-Petal Confetti Canvas
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let animationFrameId = null;
  let viewportWidth = window.innerWidth;
  let viewportHeight = window.innerHeight;

  const resizeCanvas = () => {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;
    const targetWidth = Math.floor(viewportWidth * dpr);
    const targetHeight = Math.floor(viewportHeight * dpr);
    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("orientationchange", resizeCanvas);

  const launchChampagneConfetti = (count = 70) => {
    if (!ctx || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scaledCount = viewportWidth < 640 ? Math.round(count * 0.65) : count;
    const palette = ["#d94f82", "#f8bed4", "#ff85b3", "#b32b5e", "#ffd6e6", "#ea6b9a"];
    for (let i = 0; i < scaledCount; i += 1) {
      particles.push({
        x: Math.random() * viewportWidth,
        y: -15 - Math.random() * 140,
        size: 4 + Math.random() * 5,
        speedY: 1.4 + Math.random() * 2.4,
        speedX: (Math.random() - 0.5) * 1.4,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.08,
        alpha: 0.9,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }

    if (!animationFrameId) {
      const render = () => {
        ctx.clearRect(0, 0, viewportWidth, viewportHeight);
        particles = particles.filter((p) => p.y < viewportHeight + 20 && p.alpha > 0.02);

        particles.forEach((p) => {
          p.x += p.speedX;
          p.y += p.speedY;
          p.rotation += p.spin;
          if (p.y > viewportHeight * 0.72) {
            p.alpha -= 0.015;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
          ctx.restore();
        });

        if (particles.length > 0) {
          animationFrameId = requestAnimationFrame(render);
        } else {
          animationFrameId = null;
          ctx.clearRect(0, 0, viewportWidth, viewportHeight);
        }
      };
      animationFrameId = requestAnimationFrame(render);
    }
  };

  // Pink Rose Spark Burst on ANY Button Press
  const roseLayer = document.createElement("div");
  roseLayer.className = "rose-burst-layer";
  roseLayer.setAttribute("aria-hidden", "true");
  document.body.appendChild(roseLayer);

  const rosePalettes = [
    { outer: "#f48fb1", mid: "#ec407a", core: "#ad1457", highlight: "#fce4ec" },
    { outer: "#ff9ec4", mid: "#e8538b", core: "#b32b5e", highlight: "#fff0f5" },
    { outer: "#f8bbd0", mid: "#d94f82", core: "#880e4f", highlight: "#fff5f8" }
  ];

  const createRoseSvg = (palette, size) => {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 3C22 3 26 7 25 12C29 12 33 16 31 21C32 25 28 30 23 29C21 33 15 33 13 29C8 30 4 25 5 21C3 16 7 12 11 12C10 7 14 3 18 3Z" fill="${palette.outer}"/>
        <path d="M18 7C21.5 7 24.5 10.5 23.5 14C26.8 14.5 28.5 18 26.8 21.5C27.2 24.8 23.5 27.8 20 26.8C18.5 29.2 14.5 28.8 13.5 25.8C10 26.2 7.5 23 8.8 19.5C7.2 16 10 12.8 13 13.2C12.5 9.8 15 7 18 7Z" fill="${palette.mid}"/>
        <path d="M18 11.5C20.8 11.5 23 13.8 22.8 16.5C24.5 17.8 24.2 21 21.5 22.2C20 24.2 16.2 24.2 14.8 22.2C12 21 11.8 17.8 13.5 16.5C13.2 13.8 15.2 11.5 18 11.5Z" fill="${palette.core}"/>
        <path d="M15.8 15.2C17.2 13.8 19.8 14 20.6 15.8C21.4 17.6 19.5 19.8 17.4 19.2C15.5 18.6 14.6 16.4 15.8 15.2Z" fill="${palette.highlight}" opacity="0.88"/>
      </svg>
    `;
  };

  const createPetalSvg = (color, size) => {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C17 6 20 12 17.5 17.5C15.5 21.5 8.5 21.5 6.5 17.5C4 12 7 6 12 2Z" fill="${color}"/>
      </svg>
    `;
  };

  const sparkPinkRoses = (originX, originY, count = 8) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isCompact = window.innerWidth < 640;
    const sparkCount = isCompact ? Math.min(count, 6) : count;
    const roseSize = isCompact ? 62 : 100;
    const petalSize = isCompact ? 20 : 28;
    const maxDistance = isCompact ? 75 : 120;

    for (let i = 0; i < sparkCount; i += 1) {
      const spark = document.createElement("span");
      spark.className = "rose-spark";

      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.45;
      const distance = (isCompact ? 55 : 95) + Math.random() * maxDistance;
      const midDistance = distance * 0.48;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 18;
      const txMid = Math.cos(angle) * midDistance;
      const tyMid = Math.sin(angle) * midDistance - 10;
      const rot = (Math.random() - 0.5) * 260;
      const dur = 950 + Math.random() * 480;
      const scale = 0.85 + Math.random() * 0.25;

      spark.style.left = `${originX}px`;
      spark.style.top = `${originY}px`;
      spark.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      spark.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      spark.style.setProperty("--tx-mid", `${txMid.toFixed(1)}px`);
      spark.style.setProperty("--ty-mid", `${tyMid.toFixed(1)}px`);
      spark.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
      spark.style.setProperty("--rot-mid", `${(rot * 0.45).toFixed(0)}deg`);
      spark.style.setProperty("--dur", `${dur.toFixed(0)}ms`);
      spark.style.setProperty("--scale", scale.toFixed(2));

      const palette = rosePalettes[i % rosePalettes.length];
      if (i % 3 === 2) {
        spark.innerHTML = createPetalSvg(palette.outer, petalSize);
      } else {
        spark.innerHTML = createRoseSvg(palette, roseSize);
      }

      roseLayer.appendChild(spark);
      window.setTimeout(() => {
        spark.remove();
      }, dur + 80);
    }
  };

  const createSparkleRoseSvg = (palette) => {
    return `
      <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 4C22 4 25.5 7.5 24.5 12C28.5 12 32 16 30 20.5C31 24.5 27.5 29 22.5 28C20.5 32 15.5 32 13.5 28C8.5 29 5 24.5 6 20.5C4 16 7.5 12 11.5 12C10.5 7.5 14 4 18 4Z" fill="${palette.outer}"/>
        <path d="M18 8C21 8 23.8 11 23 14.2C26 14.8 27.5 18 26 21.2C26.4 24.2 23 26.8 19.8 26C18.5 28.2 14.8 27.8 14 25C10.8 25.4 8.5 22.5 9.6 19.2C8.2 16 10.8 13 13.5 13.5C13 10.4 15.2 8 18 8Z" fill="${palette.mid}"/>
        <path d="M18 12C20.5 12 22.5 14 22.2 16.5C23.8 17.6 23.5 20.5 21 21.6C19.8 23.4 16.2 23.4 15 21.6C12.5 20.5 12.2 17.6 13.8 16.5C13.5 14 15.5 12 18 12Z" fill="${palette.core}"/>
        <path d="M16 15.2C17.2 14 19.6 14.2 20.2 15.8C20.8 17.4 19.2 19.2 17.4 18.8C15.8 18.2 15 16.4 16 15.2Z" fill="${palette.highlight}" opacity="0.9"/>
        <path d="M29.5 3L30.4 5.6L33 6.5L30.4 7.4L29.5 10L28.6 7.4L26 6.5L28.6 5.6L29.5 3Z" fill="#fff5f9"/>
        <path d="M6.5 25L7.2 27.1L9.3 27.8L7.2 28.5L6.5 30.6L5.8 28.5L3.7 27.8L5.8 27.1L6.5 25Z" fill="#ffe0ee"/>
      </svg>
    `;
  };

  const dropSparklePinkRoses = (originX, originY, count = 14) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isCompact = window.innerWidth < 640;
    const dropCount = isCompact ? Math.min(count, 8) : count;
    const spreadX = Math.min(320, window.innerWidth * 0.72);

    for (let i = 0; i < dropCount; i += 1) {
      const drop = document.createElement("span");
      drop.className = "rose-drop";

      const startOffsetX = (Math.random() - 0.5) * spreadX;
      const startOffsetY = (Math.random() - 0.5) * 90;
      const clampedX = Math.min(window.innerWidth - 24, Math.max(24, originX + startOffsetX));
      const driftX = (Math.random() - 0.5) * (isCompact ? 90 : 180);
      const driftMid = driftX * 0.45;
      const dropY = (isCompact ? 140 : 200) + Math.random() * (isCompact ? 160 : 220);
      const dropRot = (Math.random() - 0.5) * 220;
      const dropDur = 1250 + Math.random() * 650;
      const dropDelay = i * 28 + Math.random() * 60;

      drop.style.left = `${clampedX}px`;
      drop.style.top = `${originY + startOffsetY}px`;
      drop.style.animationDelay = `${dropDelay.toFixed(0)}ms`;
      drop.style.setProperty("--drift-x", `${driftX.toFixed(1)}px`);
      drop.style.setProperty("--drift-mid", `${driftMid.toFixed(1)}px`);
      drop.style.setProperty("--drop-y", `${dropY.toFixed(1)}px`);
      drop.style.setProperty("--drop-rot", `${dropRot.toFixed(0)}deg`);
      drop.style.setProperty("--rot-mid", `${(dropRot * 0.35).toFixed(0)}deg`);
      drop.style.setProperty("--drop-dur", `${dropDur.toFixed(0)}ms`);

      const palette = rosePalettes[i % rosePalettes.length];
      drop.innerHTML = createSparkleRoseSvg(palette);

      roseLayer.appendChild(drop);
      window.setTimeout(() => {
        drop.remove();
      }, dropDelay + dropDur + 80);
    }
  };

  document.addEventListener("click", (event) => {
    if (event.target.closest("input[type='range']")) return;
    const trigger = event.target.closest("button, [role='button'], .scroll-cue");
    const hasPointerCoords = event.clientX !== 0 || event.clientY !== 0;
    let x = event.clientX;
    let y = event.clientY;

    if (!hasPointerCoords && trigger) {
      const rect = trigger.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    if (hasPointerCoords || trigger) {
      dropSparklePinkRoses(x, y, 14);
    }

    if (trigger) {
      sparkPinkRoses(x, y, 8);
    }
  });

  // Cover Reveal Interaction
  const coverScreen = document.getElementById("cover-screen");
  const mainContent = document.getElementById("main-content");
  const openBtn = document.getElementById("open-edition-btn");
  const replayBtn = document.getElementById("replay-cover-btn");

  const setMainContentInert = (isHidden) => {
    if (!mainContent) return;
    if (isHidden) {
      mainContent.setAttribute("aria-hidden", "true");
      if ("inert" in mainContent) mainContent.inert = true;
    } else {
      mainContent.removeAttribute("aria-hidden");
      if ("inert" in mainContent) mainContent.inert = false;
    }
  };

  const setCoverScrollLock = (locked) => {
    document.documentElement.classList.toggle("is-cover-open", locked);
    document.body.classList.toggle("is-cover-open", locked);
  };

  if (coverScreen) {
    setCoverScrollLock(true);
    setMainContentInert(true);
  }

  const observeSections = () => {
    const sections = document.querySelectorAll(".section-reveal");
    if (!("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );
    sections.forEach((section) => {
      if (!section.classList.contains("is-visible")) {
        observer.observe(section);
      }
    });
  };

  const openEdition = () => {
    if (!coverScreen || !mainContent) return;
    setCoverScrollLock(false);
    coverScreen.classList.add("is-leaving");
    coverScreen.setAttribute("aria-hidden", "true");
    mainContent.classList.remove("is-hidden");
    setMainContentInert(false);
    observeSections();
    launchChampagneConfetti(48);
  };

  if (openBtn) {
    openBtn.addEventListener("click", openEdition);
  }

  if (replayBtn && coverScreen && mainContent) {
    replayBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      setCoverScrollLock(true);
      coverScreen.classList.remove("is-leaving");
      coverScreen.removeAttribute("aria-hidden");
      mainContent.classList.add("is-hidden");
      setMainContentInert(true);
      if (openBtn) {
        window.setTimeout(() => openBtn.focus(), 150);
      }
    });
  }

  // Synthesize warm Music-Box "Happy Birthday to You" WAV (cross-device offline support)
  const createBirthdaySongUrl = () => {
    try {
      const sampleRate = 22050;
      const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

      // F Major arrangement: [startTimeSec, durationSec, midiNotes[], gain]
      const melodyEvents = [
        // "Happy birthday to you"
        [0.05, 0.34, [60], 0.36],
        [0.41, 0.19, [60], 0.33],
        [0.62, 0.50, [62, 53], 0.38],
        [1.14, 0.50, [60, 57], 0.36],
        [1.66, 0.50, [65, 53, 57], 0.40],
        [2.18, 0.96, [64, 48, 55, 58], 0.38],

        // "Happy birthday to you"
        [3.22, 0.34, [60], 0.36],
        [3.58, 0.19, [60], 0.33],
        [3.79, 0.50, [62, 48], 0.38],
        [4.31, 0.50, [60, 55], 0.36],
        [4.83, 0.50, [67, 48, 55, 58], 0.40],
        [5.35, 0.96, [65, 53, 57, 60], 0.39],

        // "Happy birthday dear [Name]"
        [6.39, 0.34, [60], 0.36],
        [6.75, 0.19, [60], 0.33],
        [6.96, 0.50, [72, 53, 57], 0.42],
        [7.48, 0.50, [69, 60], 0.38],
        [8.00, 0.50, [65, 53, 57], 0.38],
        [8.52, 0.50, [64, 58], 0.37],
        [9.04, 0.96, [62, 58, 65], 0.39],

        // "Happy birthday to you"
        [10.08, 0.34, [70], 0.38],
        [10.44, 0.19, [70], 0.35],
        [10.65, 0.50, [69, 53, 60], 0.40],
        [11.17, 0.50, [65, 57], 0.38],
        [11.69, 0.50, [67, 48, 55, 58], 0.40],
        [12.21, 1.55, [65, 53, 57, 60], 0.42]
      ];

      const totalDuration = 14.5;
      const totalSamples = Math.floor(sampleRate * totalDuration);
      const mix = new Float32Array(totalSamples);

      melodyEvents.forEach(([startSec, durSec, notes, baseGain]) => {
        const startIdx = Math.floor(startSec * sampleRate);
        const noteTail = Math.min(totalDuration - startSec, durSec + 0.65);
        const lenSamples = Math.floor(noteTail * sampleRate);

        notes.forEach((midi, noteIdx) => {
          const freq = midiToFreq(midi);
          const omega = 2 * Math.PI * freq;
          const isLead = noteIdx === 0;
          const voiceGain = isLead ? baseGain : baseGain * 0.42;

          for (let i = 0; i < lenSamples; i += 1) {
            const idx = startIdx + i;
            if (idx >= totalSamples) break;

            const t = i / sampleRate;
            const attack = t < 0.014 ? t / 0.014 : 1;
            const releaseStart = durSec;
            const release = t > releaseStart ? Math.exp(-(t - releaseStart) * 5.2) : 1;
            const decay = Math.exp(-t * (isLead ? 2.1 : 1.7));
            const env = attack * decay * release;

            let wave = Math.sin(omega * t);
            if (isLead) {
              wave += 0.34 * Math.sin(omega * 2 * t) * Math.exp(-t * 3.8);
              wave += 0.12 * Math.sin(omega * 3 * t) * Math.exp(-t * 6.0);
            } else {
              wave += 0.2 * Math.sin(omega * 2 * t) * Math.exp(-t * 3.2);
            }

            mix[idx] += wave * env * voiceGain;
          }
        });
      });

      // Gentle 2-tap ambient echo for music-box warmth
      const delay1 = Math.floor(0.16 * sampleRate);
      const delay2 = Math.floor(0.32 * sampleRate);
      for (let i = totalSamples - 1; i >= delay2; i -= 1) {
        mix[i] += mix[i - delay1] * 0.16 + mix[i - delay2] * 0.08;
      }

      // Soft peak normalization to avoid clipping on all devices
      let peak = 0;
      for (let i = 0; i < totalSamples; i += 1) {
        const abs = Math.abs(mix[i]);
        if (abs > peak) peak = abs;
      }
      const norm = peak > 0.85 ? 0.85 / peak : 1;

      const buffer = new ArrayBuffer(44 + totalSamples * 2);
      const view = new DataView(buffer);
      const writeAscii = (offset, str) => {
        for (let i = 0; i < str.length; i += 1) {
          view.setUint8(offset + i, str.charCodeAt(i));
        }
      };

      writeAscii(0, "RIFF");
      view.setUint32(4, 36 + totalSamples * 2, true);
      writeAscii(8, "WAVE");
      writeAscii(12, "fmt ");
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * 2, true);
      view.setUint16(32, 2, true);
      view.setUint16(34, 16, true);
      writeAscii(36, "data");
      view.setUint32(40, totalSamples * 2, true);

      let offset = 44;
      for (let i = 0; i < totalSamples; i += 1) {
        const sample = Math.max(-1, Math.min(1, mix[i] * norm));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
        offset += 2;
      }

      const blob = new Blob([buffer], { type: "audio/wav" });
      return URL.createObjectURL(blob);
    } catch {
      return null;
    }
  };

  // Music & Vibe Player Interaction (Multi-track Playlist + One-by-One / Loop)
  const musicCard = document.getElementById("music-card");
  const musicStatus = document.getElementById("music-status");
  const musicTrackCounter = document.getElementById("music-track-counter");
  const musicTrackTitle = document.getElementById("music-track-title");
  const musicArtist = document.getElementById("music-artist");
  const musicPrevBtn = document.getElementById("music-prev-btn");
  const musicPlayBtn = document.getElementById("music-play-btn");
  const musicNextBtn = document.getElementById("music-next-btn");
  const musicUploadBtn = document.getElementById("music-upload-btn");
  const musicLoopBtn = document.getElementById("music-loop-btn");
  const musicClearBtn = document.getElementById("music-clear-btn");
  const musicFileInput = document.getElementById("music-file-input");
  const musicSeek = document.getElementById("music-seek");
  const musicCurrentTime = document.getElementById("music-current-time");
  const musicDuration = document.getElementById("music-duration");
  const musicQueueLabel = document.getElementById("music-queue-label");
  const musicQueueHint = document.getElementById("music-queue-hint");
  const musicPlaylist = document.getElementById("music-playlist");
  const vibeAudio = document.getElementById("vibe-audio");
  const birthdaySongUrl = createBirthdaySongUrl();
  const candleAudio = birthdaySongUrl ? new Audio(birthdaySongUrl) : null;
  if (candleAudio) {
    candleAudio.preload = "auto";
    candleAudio.playsInline = true;
  }

  const LOOP_MODES = ["all", "sequence", "one"];
  const LOOP_META = {
    all: {
      label: "Loop: All",
      pressed: "true",
      title: "Playing all songs one after another in a continuous loop"
    },
    sequence: {
      label: "One by One",
      pressed: "false",
      title: "Playing songs one by one and stopping after the last song"
    },
    one: {
      label: "Loop: One",
      pressed: "true",
      title: "Repeating the current song continuously"
    }
  };

  const MUSIC_DB_NAME = "birthday_edition_music_db";
  const MUSIC_DB_STORE = "tracks";
  const LOOP_MODE_STORAGE_KEY = "birthday_edition_music_loop_mode";
  const ACTIVE_TRACK_STORAGE_KEY = "birthday_edition_music_active_id";

  const readPref = (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const writePref = (key, value) => {
    try {
      if (value == null) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, String(value));
      }
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  };

  let musicDbPromise = null;
  const openMusicDb = () => {
    if (musicDbPromise) return musicDbPromise;
    if (typeof window.indexedDB === "undefined") {
      musicDbPromise = Promise.resolve(null);
      return musicDbPromise;
    }
    musicDbPromise = new Promise((resolve) => {
      try {
        const request = window.indexedDB.open(MUSIC_DB_NAME, 1);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(MUSIC_DB_STORE)) {
            db.createObjectStore(MUSIC_DB_STORE, { keyPath: "id" });
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return musicDbPromise;
  };

  const getAllSavedTracksFromDb = async () => {
    const db = await openMusicDb();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(MUSIC_DB_STORE, "readonly");
        const store = tx.objectStore(MUSIC_DB_STORE);
        const req = store.getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          rows.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          resolve(rows);
        };
        req.onerror = () => resolve([]);
      } catch {
        resolve([]);
      }
    });
  };

  const putTrackInDb = async (record) => {
    const db = await openMusicDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(MUSIC_DB_STORE, "readwrite");
        const store = tx.objectStore(MUSIC_DB_STORE);
        store.put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  };

  const updateSavedTrackMetaInDb = async (track, orderIdx) => {
    if (!track || !track.dbId) return;
    const db = await openMusicDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(MUSIC_DB_STORE, "readwrite");
        const store = tx.objectStore(MUSIC_DB_STORE);
        const req = store.get(track.dbId);
        req.onsuccess = () => {
          if (req.result) {
            if (typeof orderIdx === "number") req.result.order = orderIdx;
            if (Number.isFinite(track.durationSec)) req.result.durationSec = track.durationSec;
            store.put(req.result);
          }
        };
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  };

  const syncSavedTrackOrders = async () => {
    const savedTracks = tracks.filter((t) => Boolean(t.dbId));
    if (savedTracks.length === 0) return;
    const db = await openMusicDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(MUSIC_DB_STORE, "readwrite");
        const store = tx.objectStore(MUSIC_DB_STORE);
        savedTracks.forEach((track, orderIdx) => {
          const req = store.get(track.dbId);
          req.onsuccess = () => {
            if (req.result) {
              req.result.order = orderIdx;
              if (Number.isFinite(track.durationSec)) req.result.durationSec = track.durationSec;
              store.put(req.result);
            }
          };
        });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  };

  const deleteTrackFromDb = async (dbId) => {
    if (!dbId) return;
    const db = await openMusicDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(MUSIC_DB_STORE, "readwrite");
        tx.objectStore(MUSIC_DB_STORE).delete(dbId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  };

  const clearTracksFromDb = async () => {
    const db = await openMusicDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(MUSIC_DB_STORE, "readwrite");
        tx.objectStore(MUSIC_DB_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  };

  const savedLoopPref = readPref(LOOP_MODE_STORAGE_KEY);
  let loopMode = LOOP_MODES.includes(savedLoopPref) ? savedLoopPref : "all";
  let tracks = [];
  let currentIndex = 0;
  let trackIdSeq = 0;
  let usingBuiltInBirthdaySong = false;
  let candleStartedSong = false;
  let pausedVibeForCandle = false;
  let hasImportedThisSession = false;

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  const makeTrack = ({
    title,
    artist,
    src,
    isBuiltIn = false,
    isObjectUrl = false,
    durationSec = null,
    dbId = null
  }) => {
    trackIdSeq += 1;
    return {
      id: `track-${trackIdSeq}`,
      title: title || "Birthday Track",
      artist: artist || "Your chosen vibe",
      src,
      isBuiltIn,
      isObjectUrl,
      durationSec,
      dbId
    };
  };

  const revokeTrackUrl = (track) => {
    if (!track || !track.isObjectUrl || !track.src) return;
    const stillUsed = tracks.some((item) => item !== track && item.src === track.src);
    if (!stillUsed) {
      URL.revokeObjectURL(track.src);
    }
  };

  const stopCandleAudio = () => {
    if (candleAudio && !candleAudio.paused) {
      candleAudio.pause();
      candleAudio.currentTime = 0;
    }
    candleStartedSong = false;
    pausedVibeForCandle = false;
  };

  const syncLoopButton = () => {
    const meta = LOOP_META[loopMode];
    if (vibeAudio) {
      vibeAudio.loop = loopMode === "one";
    }
    if (musicLoopBtn) {
      musicLoopBtn.textContent = meta.label;
      musicLoopBtn.setAttribute("aria-pressed", meta.pressed);
      musicLoopBtn.title = meta.title;
    }
  };

  const syncMusicUi = (playing) => {
    if (musicCard) musicCard.classList.toggle("is-playing", playing);
    if (musicPlayBtn) musicPlayBtn.textContent = playing ? "Pause Vibe" : "Play Vibe";
    if (musicStatus) {
      if (playing) {
        musicStatus.textContent = "Now vibing";
      } else if (vibeAudio && vibeAudio.getAttribute("src")) {
        musicStatus.textContent = vibeAudio.currentTime > 0 ? "Paused" : "Ready to play";
      } else {
        musicStatus.textContent = "Ready to vibe";
      }
    }
    if (musicPlaylist) {
      const items = musicPlaylist.querySelectorAll(".music-track-item");
      items.forEach((item, idx) => {
        item.classList.toggle("is-active", idx === currentIndex);
        item.classList.toggle("is-playing", playing && idx === currentIndex);
      });
    }
  };

  const updateTrackDurationUi = (trackId, durationSec) => {
    if (!musicPlaylist || !Number.isFinite(durationSec)) return;
    const durEl = musicPlaylist.querySelector(`[data-track-duration="${trackId}"]`);
    if (durEl) {
      durEl.textContent = formatTime(durationSec);
    }
  };

  const probeTrackDuration = (track) => {
    if (!track || !track.src || track.durationSec != null) return;
    const probe = new Audio();
    probe.preload = "metadata";
    const cleanup = () => {
      probe.removeEventListener("loadedmetadata", onMeta);
      probe.removeEventListener("error", cleanup);
      probe.src = "";
    };
    const onMeta = () => {
      if (Number.isFinite(probe.duration) && probe.duration > 0) {
        track.durationSec = probe.duration;
        updateTrackDurationUi(track.id, probe.duration);
        if (tracks[currentIndex] && tracks[currentIndex].id === track.id && musicDuration) {
          musicDuration.textContent = formatTime(probe.duration);
        }
        if (track.dbId) {
          updateSavedTrackMetaInDb(track);
        }
      }
      cleanup();
    };
    probe.addEventListener("loadedmetadata", onMeta);
    probe.addEventListener("error", cleanup);
    probe.src = track.src;
  };

  const renderPlaylist = () => {
    const count = tracks.length;
    const activeNumber = count > 0 ? currentIndex + 1 : 0;

    if (musicTrackCounter) {
      musicTrackCounter.textContent = `Track ${activeNumber} / ${count}`;
    }
    if (musicQueueLabel) {
      musicQueueLabel.textContent = `Queue · ${count} ${count === 1 ? "Song" : "Songs"}`;
    }
    if (musicQueueHint) {
      const hasSavedTracks = tracks.some((t) => Boolean(t.dbId));
      const modeVerb = hasSavedTracks ? "saved" : "queued";
      if (count < 3) {
        if (count === 1 && tracks[0] && tracks[0].isBuiltIn) {
          musicQueueHint.textContent = "Select 3+ songs at once or add them one by one (saved automatically)";
        } else {
          const needed = 3 - count;
          musicQueueHint.textContent = `Add ${needed} more ${needed === 1 ? "song" : "songs"} for a 3+ track mix (saved automatically)`;
        }
      } else if (loopMode === "all") {
        musicQueueHint.textContent = `${count} songs ${modeVerb} · Playing one after another in loop`;
      } else if (loopMode === "sequence") {
        musicQueueHint.textContent = `${count} songs ${modeVerb} · Playing one by one`;
      } else {
        musicQueueHint.textContent = `${count} songs ${modeVerb} · Repeating current song`;
      }
    }
    if (musicClearBtn) {
      musicClearBtn.hidden = !tracks.some((t) => !t.isBuiltIn);
    }
    if (musicPrevBtn) {
      musicPrevBtn.disabled = count === 0;
    }
    if (musicNextBtn) {
      musicNextBtn.disabled = count <= 1;
    }

    if (!musicPlaylist) return;
    musicPlaylist.innerHTML = "";
    const playing = Boolean(vibeAudio && !vibeAudio.paused);

    tracks.forEach((track, idx) => {
      const li = document.createElement("li");
      li.className = "music-track-item";
      if (idx === currentIndex) li.classList.add("is-active");
      if (playing && idx === currentIndex) li.classList.add("is-playing");

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "music-track-select";
      selectBtn.setAttribute("aria-label", `Play ${track.title}`);

      const indexSpan = document.createElement("span");
      indexSpan.className = "music-track-index";
      indexSpan.textContent = String(idx + 1).padStart(2, "0");

      const metaSpan = document.createElement("span");
      metaSpan.className = "music-track-meta";

      const nameSpan = document.createElement("span");
      nameSpan.className = "music-track-name";
      nameSpan.textContent = track.title;

      const subSpan = document.createElement("span");
      subSpan.className = "music-track-sub";
      subSpan.textContent = track.artist;

      metaSpan.appendChild(nameSpan);
      metaSpan.appendChild(subSpan);

      const durSpan = document.createElement("span");
      durSpan.className = "music-track-duration";
      durSpan.setAttribute("data-track-duration", track.id);
      durSpan.textContent = track.durationSec ? formatTime(track.durationSec) : "--:--";

      selectBtn.appendChild(indexSpan);
      selectBtn.appendChild(metaSpan);
      selectBtn.appendChild(durSpan);
      selectBtn.addEventListener("click", () => {
        loadTrack(idx, { autoplay: true });
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "music-track-remove";
      removeBtn.setAttribute("aria-label", `Remove ${track.title}`);
      removeBtn.title = `Remove ${track.title}`;
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        removeTrack(idx);
      });

      li.appendChild(selectBtn);
      li.appendChild(removeBtn);
      musicPlaylist.appendChild(li);
    });
  };

  const loadTrack = (idx, { autoplay = false } = {}) => {
    if (!vibeAudio || tracks.length === 0) return;
    const safeIdx = Math.max(0, Math.min(idx, tracks.length - 1));
    const track = tracks[safeIdx];
    currentIndex = safeIdx;
    usingBuiltInBirthdaySong = Boolean(track.isBuiltIn);
    writePref(ACTIVE_TRACK_STORAGE_KEY, track.dbId || "");

    vibeAudio.src = track.src;
    vibeAudio.loop = loopMode === "one";
    vibeAudio.load();

    if (musicTrackTitle) musicTrackTitle.textContent = track.title;
    if (musicArtist) musicArtist.textContent = track.artist;
    if (musicSeek) musicSeek.value = "0";
    if (musicCurrentTime) musicCurrentTime.textContent = "0:00";
    if (musicDuration) {
      musicDuration.textContent = track.durationSec ? formatTime(track.durationSec) : "0:00";
    }

    renderPlaylist();

    if (autoplay) {
      stopCandleAudio();
      vibeAudio.play().then(
        () => syncMusicUi(true),
        () => syncMusicUi(false)
      );
    } else {
      syncMusicUi(false);
    }
  };

  const initDefaultTracks = () => {
    const initial = [];
    if (cfg.music && Array.isArray(cfg.music.tracks) && cfg.music.tracks.length > 0) {
      cfg.music.tracks.forEach((item, idx) => {
        if (item && typeof item.audioSrc === "string" && item.audioSrc.trim() !== "") {
          initial.push(
            makeTrack({
              title: item.title || `Birthday Track ${idx + 1}`,
              artist: item.artist || "Birthday Playlist",
              src: item.audioSrc.trim()
            })
          );
        }
      });
    }
    if (initial.length === 0 && cfg.music && cfg.music.audioSrc && cfg.music.audioSrc.trim() !== "") {
      initial.push(
        makeTrack({
          title: cfg.music.trackTitle || "Birthday Track",
          artist: cfg.music.artist || "Music Box Birthday Edition",
          src: cfg.music.audioSrc.trim()
        })
      );
    }
    if (initial.length === 0 && birthdaySongUrl) {
      initial.push(
        makeTrack({
          title: (cfg.music && cfg.music.trackTitle) || "Happy Birthday to You",
          artist: (cfg.music && cfg.music.artist) || "Music Box Birthday Edition",
          src: birthdaySongUrl,
          isBuiltIn: true,
          durationSec: 14.5
        })
      );
    }
    tracks = initial;
    tracks.forEach(probeTrackDuration);
    syncLoopButton();
    if (tracks.length > 0) {
      loadTrack(0, { autoplay: false });
    } else {
      renderPlaylist();
      syncMusicUi(false);
    }
  };

  const removeTrack = (idx) => {
    if (idx < 0 || idx >= tracks.length) return;
    const wasPlaying = Boolean(vibeAudio && !vibeAudio.paused);
    const [removed] = tracks.splice(idx, 1);
    revokeTrackUrl(removed);
    if (removed && removed.dbId) {
      deleteTrackFromDb(removed.dbId).then(() => syncSavedTrackOrders());
    }

    if (tracks.length === 0) {
      writePref(ACTIVE_TRACK_STORAGE_KEY, null);
      if (vibeAudio) {
        vibeAudio.pause();
        vibeAudio.removeAttribute("src");
        vibeAudio.load();
      }
      initDefaultTracks();
      return;
    }

    if (idx < currentIndex) {
      currentIndex -= 1;
      renderPlaylist();
      syncMusicUi(wasPlaying);
    } else if (idx === currentIndex) {
      const nextIdx = Math.min(currentIndex, tracks.length - 1);
      loadTrack(nextIdx, { autoplay: wasPlaying });
    } else {
      renderPlaylist();
      syncMusicUi(wasPlaying);
    }
  };

  const isAudioFile = (file) => {
    if (!file) return false;
    if (file.type && file.type.startsWith("audio/")) return true;
    return /\.(mp3|m4a|wav|ogg|aac|flac|opus|webm)$/i.test(file.name);
  };

  const persistImportedFile = async (track, file) => {
    if (!track || !track.dbId || !file) return;
    try {
      const buffer = await file.arrayBuffer();
      const savedList = tracks.filter((t) => Boolean(t.dbId));
      const orderIdx = savedList.indexOf(track);
      if (orderIdx === -1) return;
      await putTrackInDb({
        id: track.dbId,
        order: orderIdx,
        title: track.title,
        artist: track.artist,
        durationSec: track.durationSec,
        mimeType: file.type || "audio/mpeg",
        buffer
      });
    } catch {
      // Fallback: if reading file bytes fails, track remains playable in current session
    }
  };

  const importFiles = (fileList) => {
    const files = Array.from(fileList || []).filter(isAudioFile);
    if (files.length === 0 || !vibeAudio) return;

    hasImportedThisSession = true;

    const newTracks = files.map((file, idx) => {
      const cleanTitle = file.name.replace(/\.[^/.]+$/, "");
      const dbId = `saved-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 8)}`;
      const track = makeTrack({
        title: cleanTitle || "Birthday Track",
        artist: "Your chosen vibe",
        src: URL.createObjectURL(file),
        isBuiltIn: false,
        isObjectUrl: true,
        dbId
      });
      return { track, file };
    });

    const trackObjects = newTracks.map((entry) => entry.track);
    trackObjects.forEach(probeTrackDuration);

    const hadOnlyBuiltIn = tracks.length === 1 && tracks[0].isBuiltIn;
    if (hadOnlyBuiltIn) {
      tracks = trackObjects;
      loadTrack(0, { autoplay: true });
    } else {
      const wasEmpty = tracks.length === 0;
      tracks.push(...trackObjects);
      if (wasEmpty) {
        loadTrack(0, { autoplay: true });
      } else {
        renderPlaylist();
        syncMusicUi(!vibeAudio.paused);
      }
    }

    newTracks.forEach(({ track, file }) => {
      persistImportedFile(track, file);
    });
  };

  const restoreSavedTracks = async () => {
    const records = await getAllSavedTracksFromDb();
    if (!records.length || hasImportedThisSession) return;

    const restored = records
      .map((record) => {
        const blob = record.buffer
          ? new Blob([record.buffer], { type: record.mimeType || "audio/mpeg" })
          : record.blob;
        if (!blob) return null;
        return makeTrack({
          title: record.title || "Birthday Track",
          artist: record.artist || "Your chosen vibe",
          src: URL.createObjectURL(blob),
          isBuiltIn: false,
          isObjectUrl: true,
          durationSec: Number.isFinite(record.durationSec) ? record.durationSec : null,
          dbId: record.id
        });
      })
      .filter(Boolean);

    if (restored.length === 0 || hasImportedThisSession) return;

    const wasPlaying = Boolean(vibeAudio && !vibeAudio.paused);
    const hadOnlyBuiltIn = tracks.length === 1 && tracks[0].isBuiltIn;
    if (hadOnlyBuiltIn || tracks.length === 0) {
      tracks = restored;
    } else {
      tracks.push(...restored);
    }

    restored.forEach(probeTrackDuration);

    const savedActiveId = readPref(ACTIVE_TRACK_STORAGE_KEY);
    const matchedIdx = savedActiveId ? tracks.findIndex((t) => t.dbId === savedActiveId) : -1;
    loadTrack(matchedIdx >= 0 ? matchedIdx : 0, { autoplay: wasPlaying });
  };

  initDefaultTracks();
  restoreSavedTracks();

  if (musicUploadBtn && musicFileInput) {
    musicUploadBtn.addEventListener("click", () => {
      musicFileInput.click();
    });

    musicFileInput.addEventListener("change", (event) => {
      importFiles(event.target.files);
      musicFileInput.value = "";
    });
  }

  if (musicCard) {
    musicCard.addEventListener("dragover", (event) => {
      event.preventDefault();
      musicCard.classList.add("is-dragover");
    });

    musicCard.addEventListener("dragleave", (event) => {
      if (!musicCard.contains(event.relatedTarget)) {
        musicCard.classList.remove("is-dragover");
      }
    });

    musicCard.addEventListener("drop", (event) => {
      event.preventDefault();
      musicCard.classList.remove("is-dragover");
      if (event.dataTransfer && event.dataTransfer.files) {
        importFiles(event.dataTransfer.files);
      }
    });
  }

  if (musicClearBtn) {
    musicClearBtn.addEventListener("click", () => {
      tracks.forEach(revokeTrackUrl);
      tracks = [];
      clearTracksFromDb();
      writePref(ACTIVE_TRACK_STORAGE_KEY, null);
      if (vibeAudio) {
        vibeAudio.pause();
      }
      initDefaultTracks();
    });
  }

  if (musicPrevBtn && vibeAudio) {
    musicPrevBtn.addEventListener("click", () => {
      if (tracks.length === 0) return;
      if (vibeAudio.currentTime > 3 || tracks.length === 1) {
        vibeAudio.currentTime = 0;
        if (musicSeek) musicSeek.value = "0";
        if (musicCurrentTime) musicCurrentTime.textContent = "0:00";
        if (!vibeAudio.paused) return;
        stopCandleAudio();
        vibeAudio.play().then(
          () => syncMusicUi(true),
          () => syncMusicUi(false)
        );
        return;
      }
      const prevIdx = (currentIndex - 1 + tracks.length) % tracks.length;
      loadTrack(prevIdx, { autoplay: true });
    });
  }

  if (musicNextBtn && vibeAudio) {
    musicNextBtn.addEventListener("click", () => {
      if (tracks.length <= 1) return;
      const nextIdx = (currentIndex + 1) % tracks.length;
      loadTrack(nextIdx, { autoplay: true });
    });
  }

  if (musicPlayBtn && vibeAudio) {
    musicPlayBtn.addEventListener("click", () => {
      if (!vibeAudio.getAttribute("src")) {
        if (musicStatus) musicStatus.textContent = "Pick songs first";
        if (musicFileInput) musicFileInput.click();
        return;
      }
      if (vibeAudio.paused) {
        stopCandleAudio();
        vibeAudio.play().then(
          () => syncMusicUi(true),
          () => syncMusicUi(false)
        );
      } else {
        vibeAudio.pause();
        syncMusicUi(false);
      }
    });
  }

  if (musicLoopBtn && vibeAudio) {
    musicLoopBtn.addEventListener("click", () => {
      const nextModeIdx = (LOOP_MODES.indexOf(loopMode) + 1) % LOOP_MODES.length;
      loopMode = LOOP_MODES[nextModeIdx];
      writePref(LOOP_MODE_STORAGE_KEY, loopMode);
      syncLoopButton();
      renderPlaylist();
    });
  }

  let isSeeking = false;

  if (vibeAudio) {
    vibeAudio.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(vibeAudio.duration) && vibeAudio.duration > 0) {
        if (tracks[currentIndex]) {
          tracks[currentIndex].durationSec = vibeAudio.duration;
          updateTrackDurationUi(tracks[currentIndex].id, vibeAudio.duration);
          if (tracks[currentIndex].dbId) {
            updateSavedTrackMetaInDb(tracks[currentIndex]);
          }
        }
        if (musicDuration) musicDuration.textContent = formatTime(vibeAudio.duration);
      }
    });

    vibeAudio.addEventListener("timeupdate", () => {
      if (isSeeking) return;
      if (musicCurrentTime) musicCurrentTime.textContent = formatTime(vibeAudio.currentTime);
      if (musicSeek && Number.isFinite(vibeAudio.duration) && vibeAudio.duration > 0) {
        musicSeek.value = String((vibeAudio.currentTime / vibeAudio.duration) * 100);
      }
    });

    vibeAudio.addEventListener("play", () => syncMusicUi(true));
    vibeAudio.addEventListener("pause", () => syncMusicUi(false));
    vibeAudio.addEventListener("ended", () => {
      if (loopMode === "one") return;
      if (tracks.length === 0) {
        syncMusicUi(false);
        return;
      }
      if (loopMode === "all") {
        const nextIdx = (currentIndex + 1) % tracks.length;
        if (nextIdx === currentIndex) {
          vibeAudio.currentTime = 0;
          vibeAudio.play().then(
            () => syncMusicUi(true),
            () => syncMusicUi(false)
          );
        } else {
          loadTrack(nextIdx, { autoplay: true });
        }
        return;
      }
      if (currentIndex + 1 < tracks.length) {
        loadTrack(currentIndex + 1, { autoplay: true });
      } else {
        syncMusicUi(false);
      }
    });
  }

  if (musicSeek && vibeAudio) {
    const startSeek = () => {
      isSeeking = true;
    };
    const endSeek = () => {
      isSeeking = false;
    };
    musicSeek.addEventListener("pointerdown", startSeek);
    musicSeek.addEventListener("touchstart", startSeek, { passive: true });
    musicSeek.addEventListener("pointerup", endSeek);
    musicSeek.addEventListener("touchend", endSeek);
    musicSeek.addEventListener("change", endSeek);

    musicSeek.addEventListener("input", () => {
      if (Number.isFinite(vibeAudio.duration) && vibeAudio.duration > 0) {
        const targetTime = (Number(musicSeek.value) / 100) * vibeAudio.duration;
        vibeAudio.currentTime = targetTime;
        if (musicCurrentTime) musicCurrentTime.textContent = formatTime(targetTime);
      }
    });
  }

  // Candle & Wish Interaction (with 3-second wish timer)
  const candleTrigger = document.getElementById("candle-trigger");
  const wishBtn = document.getElementById("wish-btn");
  const candleFlame = document.getElementById("candle-flame");
  const candleSmoke = document.getElementById("candle-smoke");
  const wishCountdown = document.getElementById("wish-countdown");
  const wishReveal = document.getElementById("wish-reveal");
  let candleLit = true;
  let countdownIntervalId = null;

  const startCandleBirthdaySong = () => {
    if (usingBuiltInBirthdaySong && vibeAudio) {
      vibeAudio.currentTime = 0;
      candleStartedSong = true;
      vibeAudio.play().then(
        () => syncMusicUi(true),
        () => {
          candleStartedSong = false;
          syncMusicUi(false);
        }
      );
      return;
    }

    if (candleAudio) {
      if (vibeAudio && !vibeAudio.paused) {
        vibeAudio.pause();
        pausedVibeForCandle = true;
      }
      candleAudio.currentTime = 0;
      candleStartedSong = true;
      candleAudio.play().catch(() => {
        candleStartedSong = false;
      });
    }
  };

  const stopCandleBirthdaySong = () => {
    if (candleStartedSong) {
      if (usingBuiltInBirthdaySong && vibeAudio) {
        vibeAudio.pause();
        vibeAudio.currentTime = 0;
        syncMusicUi(false);
      } else if (candleAudio) {
        candleAudio.pause();
        candleAudio.currentTime = 0;
      }
      candleStartedSong = false;
    }

    if (pausedVibeForCandle && vibeAudio && !usingBuiltInBirthdaySong) {
      pausedVibeForCandle = false;
      vibeAudio.play().then(
        () => syncMusicUi(true),
        () => syncMusicUi(false)
      );
    }
  };

  const clearCountdown = () => {
    if (countdownIntervalId !== null) {
      window.clearInterval(countdownIntervalId);
      countdownIntervalId = null;
    }
    if (candleFlame) candleFlame.classList.remove("is-counting-down");
    if (wishBtn) wishBtn.disabled = false;
    if (candleTrigger) candleTrigger.disabled = false;
  };

  const extinguishCandle = () => {
    clearCountdown();
    candleLit = false;
    if (candleFlame) candleFlame.classList.add("is-extinguished");
    if (candleSmoke) {
      candleSmoke.classList.remove("is-rising");
      // Force reflow so smoke animation replays cleanly if relit
      void candleSmoke.offsetWidth;
      candleSmoke.classList.add("is-rising");
    }
    if (wishCountdown) wishCountdown.hidden = true;
    if (wishReveal) wishReveal.hidden = false;
    if (wishBtn) wishBtn.textContent = cfg.wish.replayText;
    launchChampagneConfetti(80);

    if (candleFlame) {
      const flameRect = candleFlame.getBoundingClientRect();
      sparkPinkRoses(
        flameRect.left + flameRect.width / 2,
        flameRect.top + flameRect.height / 2,
        10
      );
    }
  };

  const toggleCandle = () => {
    if (!candleFlame || !candleSmoke || !wishBtn || !wishReveal) return;
    if (countdownIntervalId !== null) return;

    if (candleLit) {
      let secondsLeft = 3;
      candleFlame.classList.add("is-counting-down");
      wishBtn.disabled = true;
      if (candleTrigger) candleTrigger.disabled = true;
      startCandleBirthdaySong();

      const updateCountdownDisplay = (sec) => {
        if (wishCountdown) {
          wishCountdown.hidden = false;
          wishCountdown.textContent = `Make a wish… ${sec}`;
        }
        wishBtn.textContent = `Blowing in ${sec}…`;
      };

      updateCountdownDisplay(secondsLeft);

      countdownIntervalId = window.setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft > 0) {
          updateCountdownDisplay(secondsLeft);
        } else {
          extinguishCandle();
        }
      }, 1000);
    } else {
      clearCountdown();
      stopCandleBirthdaySong();
      candleLit = true;
      candleFlame.classList.remove("is-extinguished");
      candleSmoke.classList.remove("is-rising");
      if (wishCountdown) wishCountdown.hidden = true;
      wishReveal.hidden = true;
      wishBtn.textContent = cfg.wish.buttonText;
    }
  };

  if (candleTrigger) candleTrigger.addEventListener("click", toggleCandle);
  if (wishBtn) wishBtn.addEventListener("click", toggleCandle);
})();
