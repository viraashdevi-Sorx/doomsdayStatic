import React, { useState, useEffect, useRef, useCallback } from 'react';

const ROSTER = [
  {
    id: 'ironman',
    name: 'Iron Man',
    role: 'Blaster Striker',
    hp: 340,
    damage: 14,
    cooldown: 1.55,
    color: '#ef4444',
    accent: '#facc15',
    blastColor: '#38bdf8',
    weapon: 'Repulsor Blaster',
    soundLabel: 'Repulsor Sweep'
  },
  {
    id: 'thor',
    name: 'Thor',
    role: 'Lightning Bruiser',
    hp: 400,
    damage: 18,
    cooldown: 1.9,
    color: '#b91c1c',
    accent: '#94a3b8',
    blastColor: '#60a5fa',
    weapon: 'Mjolnir Lightning',
    soundLabel: 'Thunder Boom'
  },
  {
    id: 'cap',
    name: 'Captain America',
    role: 'Shield Tactician',
    hp: 370,
    damage: 15,
    cooldown: 1.75,
    color: '#1d4ed8',
    accent: '#f8fafc',
    blastColor: '#ef4444',
    weapon: 'Vibranium Shield',
    soundLabel: 'Shield Ping'
  },
  {
    id: 'hulk',
    name: 'Hulk',
    role: 'Gamma Tank',
    hp: 460,
    damage: 20,
    cooldown: 2.1,
    color: '#16a34a',
    accent: '#7e22ce',
    blastColor: '#4ade80',
    weapon: 'Gamma Shockwave',
    soundLabel: 'Gamma Boom'
  },
  {
    id: 'widow',
    name: 'Black Widow',
    role: 'Rapid Marksman',
    hp: 300,
    damage: 12,
    cooldown: 1.35,
    color: '#1e293b',
    accent: '#dc2626',
    blastColor: '#f43f5e',
    weapon: "Widow's Bite",
    soundLabel: 'Stinger Burst'
  }
];

const FLOOR_Y = 468;
const GRAVITY = 1500;

export default function DrDoomVsAvengers() {
  const [screen, setScreen] = useState('select'); // 'select' | 'battle'
  const [selectedIds, setSelectedIds] = useState(['ironman', 'thor', 'cap']);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoBlast, setAutoBlast] = useState(true);
  const [previewStatus, setPreviewStatus] = useState(
    'You are Dr. Doom! Blast all 3 Avengers to win.'
  );
  const [endResult, setEndResult] = useState(null); // { victory, time, damage }

  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);
  const autoBlastRef = useRef(autoBlast);

  const gameRef = useRef({
    playing: false,
    doom: null,
    enemies: [],
    projectiles: [],
    particles: [],
    floatTexts: [],
    keys: {},
    touch: { left: false, right: false },
    screenShake: 0,
    matchTime: 0,
    totalDamageDealt: 0,
    lastTime: 0,
    rafId: null
  });

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    autoBlastRef.current = autoBlast;
  }, [autoBlast]);

  // === WEB AUDIO SYNTHESIS ===
  const ensureAudio = useCallback(() => {
    if (!soundEnabledRef.current) return null;
    if (!audioCtxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtxRef.current = new AC();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const playNoiseBurst = useCallback(
    (duration, filterFreq, gainVal) => {
      const ctx = ensureAudio();
      if (!ctx) return;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    },
    [ensureAudio]
  );

  const playSound = useCallback(
    (type) => {
      const ctx = ensureAudio();
      if (!ctx) return;
      const t = ctx.currentTime;

      if (type === 'ironman') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(980, t);
        osc.frequency.exponentialRampToValueAtTime(180, t + 0.18);
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.setValueAtTime(1400, t);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
        osc.connect(flt);
        flt.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.2);
      } else if (type === 'thor') {
        playNoiseBurst(0.28, 2200, 0.15);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, t);
        osc.frequency.exponentialRampToValueAtTime(38, t + 0.34);
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.38);
      } else if (type === 'cap') {
        [920, 1420].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + i * 0.06);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.45, t + i * 0.06 + 0.14);
          gain.gain.setValueAtTime(0.1, t + i * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.06 + 0.18);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + i * 0.06);
          osc.stop(t + i * 0.06 + 0.2);
        });
      } else if (type === 'hulk') {
        playNoiseBurst(0.25, 520, 0.18);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(110, t);
        osc.frequency.exponentialRampToValueAtTime(28, t + 0.3);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.34);
      } else if (type === 'widow') {
        [0, 0.07].forEach((d) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(1600, t + d);
          osc.frequency.exponentialRampToValueAtTime(420, t + d + 0.09);
          gain.gain.setValueAtTime(0.08, t + d);
          gain.gain.exponentialRampToValueAtTime(0.001, t + d + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + d);
          osc.stop(t + d + 0.11);
        });
      } else if (type === 'doom') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(380, t);
        osc.frequency.linearRampToValueAtTime(110, t + 0.22);
        const flt = ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(1100, t);
        flt.frequency.linearRampToValueAtTime(240, t + 0.22);
        gain.gain.setValueAtTime(0.16, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(flt);
        flt.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.26);
      } else if (type === 'shield') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, t);
        osc.frequency.exponentialRampToValueAtTime(660, t + 0.28);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.32);
      } else if (type === 'hit') {
        playNoiseBurst(0.06, 1200, 0.08);
      }
    },
    [ensureAudio, playNoiseBurst]
  );

  // === GAME HELPERS ===
  const spawnParticles = (x, y, color, count = 10, speed = 220) => {
    const g = gameRef.current;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 40 + Math.random() * speed;
      g.particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 40,
        life: 0.28 + Math.random() * 0.25,
        maxLife: 0.5,
        color,
        r: 2.5 + Math.random() * 3.5
      });
    }
  };

  const addFloatText = (x, y, text, color) => {
    gameRef.current.floatTexts.push({ x, y, text, color, life: 0.75 });
  };

  const fireDoomBlast = useCallback(
    (isBarrage = false) => {
      const g = gameRef.current;
      if (!g.playing || !g.doom) return;
      g.doom.armRaise = 1.0;
      playSound('doom');
      const mx = g.doom.x + 42;
      const my = g.doom.y - 84;
      if (isBarrage) {
        g.screenShake = 10;
        addFloatText(g.doom.x, g.doom.y - 150, 'DOOM BARRAGE!', '#4ade80');
        [-180, -70, 0, 70, 180].forEach((vy) => {
          g.projectiles.push({
            owner: 'doom',
            type: 'doom_barrage',
            x: mx,
            y: my,
            vx: 720,
            vy: vy * 0.45,
            damage: 34,
            r: 12,
            color: '#4ade80'
          });
        });
        spawnParticles(mx, my, '#4ade80', 16, 220);
      } else {
        g.projectiles.push({
          owner: 'doom',
          type: 'doom_plasma',
          x: mx,
          y: my,
          vx: 760,
          vy: 0,
          damage: 26,
          r: 9,
          color: '#22c55e'
        });
        spawnParticles(mx, my, '#22c55e', 6, 150);
      }
    },
    [playSound]
  );

  const triggerDoomBarrage = useCallback(() => {
    const g = gameRef.current;
    if (!g.playing || !g.doom || g.doom.specialCd > 0) return;
    g.doom.specialCd = 5.0;
    fireDoomBlast(true);
  }, [fireDoomBlast]);

  const triggerDoomShield = useCallback(() => {
    const g = gameRef.current;
    if (!g.playing || !g.doom || g.doom.shieldCd > 0) return;
    g.doom.shieldTimer = 2.6;
    g.doom.shieldCd = 7.5;
    playSound('shield');
    addFloatText(g.doom.x, g.doom.y - 150, 'MYSTIC SHIELD!', '#2dd4bf');
  }, [playSound]);

  const jumpDoom = useCallback(() => {
    const g = gameRef.current;
    if (g.playing && g.doom && g.doom.grounded) {
      g.doom.vy = -610;
      g.doom.grounded = false;
    }
  }, []);

  // === DRAWING FUNCTIONS ===
  const drawDoomPlayer = (ctx, b) => {
    ctx.save();
    ctx.translate(b.x, b.y);
    if (b.shieldTimer > 0) {
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.9)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(12, -72, 72, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 38, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#14532d';
    ctx.beginPath();
    ctx.moveTo(14, -108);
    ctx.lineTo(-42 - Math.sin(b.walkPhase) * 7, -12);
    ctx.lineTo(18, -16);
    ctx.closePath();
    ctx.fill();

    const legSwing = Math.sin(b.walkPhase) * 7;
    ctx.fillStyle = '#475569';
    ctx.fillRect(-18 - legSwing, -46, 15, 44);
    ctx.fillRect(6 + legSwing, -46, 15, 44);

    ctx.fillStyle = b.hitFlash > 0 ? '#fecaca' : '#64748b';
    ctx.fillRect(-24, -102, 48, 58);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(-24, -68, 48, 28);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-24, -68, 48, 5);
    ctx.beginPath();
    ctx.arc(-14, -95, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(14, -95, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#166534';
    ctx.beginPath();
    ctx.arc(0, -118, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = b.hitFlash > 0 ? '#fff' : '#94a3b8';
    ctx.fillRect(-10, -128, 24, 24);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(-4, -121, 7, 4);
    ctx.fillRect(6, -121, 7, 4);

    ctx.save();
    ctx.translate(16, -84);
    ctx.rotate(b.armRaise * -0.25);
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, -8, 34, 15);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(36, 0, 7 + b.armRaise * 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  };

  const drawEnemyHero = (ctx, h) => {
    if (!h.alive) return;
    const isHulk = h.id === 'hulk';
    const scale = isHulk ? 1.15 : 0.98;
    const swing = Math.sin(h.walkPhase) * 8;
    const recoilX = h.recoil * 8;

    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.scale(-scale, scale);

    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (h.id === 'thor') {
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(-10, -72);
      ctx.lineTo(-34 - Math.sin(h.walkPhase * 1.3) * 6, -16);
      ctx.lineTo(-8, -22);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle =
      h.id === 'ironman' ? '#b91c1c' : h.id === 'hulk' ? '#581c87' : h.id === 'cap' ? '#1e3a8a' : '#0f172a';
    ctx.fillRect(-10 - swing * 0.6, -34, 10, 32);
    ctx.fillRect(2 + swing * 0.6, -34, 10, 32);
    ctx.fillStyle = h.id === 'ironman' ? '#facc15' : h.id === 'cap' ? '#dc2626' : '#334155';
    ctx.fillRect(-10 - swing * 0.6, -8, 13, 8);
    ctx.fillRect(2 + swing * 0.6, -8, 13, 8);

    ctx.fillStyle = h.hitFlash > 0 ? '#bbf7d0' : h.color;
    ctx.fillRect(-14, -74, 28, 42);

    if (h.id === 'ironman') {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(2, -56, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-14, -40, 28, 6);
    } else if (h.id === 'cap') {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-14, -42, 28, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-14, -48, 28, 6);
      ctx.beginPath();
      ctx.arc(0, -58, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.id === 'thor') {
      ctx.fillStyle = '#475569';
      ctx.fillRect(-14, -74, 28, 42);
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(-6, -60, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(6, -60, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.id === 'widow') {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-10, -40, 20, 5);
    }

    ctx.fillStyle = h.id === 'ironman' ? '#ef4444' : h.id === 'hulk' ? '#22c55e' : '#f1c27d';
    ctx.beginPath();
    ctx.arc(0, -86, 13, 0, Math.PI * 2);
    ctx.fill();

    if (h.id === 'ironman') {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, -94, 12, 14);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(4, -89, 7, 3);
    } else if (h.id === 'cap') {
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(0, -88, 13, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(-2, -97, 5, 5);
    } else if (h.id === 'thor') {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-12, -98, 24, 9);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-14, -92, 6, 16);
    } else if (h.id === 'widow') {
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-14, -96, 16, 18);
    } else if (h.id === 'hulk') {
      ctx.fillStyle = '#052e16';
      ctx.fillRect(-13, -99, 26, 9);
    }

    ctx.save();
    ctx.translate(6 - recoilX, -62);
    ctx.fillStyle = h.id === 'ironman' ? '#facc15' : h.id === 'hulk' ? '#16a34a' : h.color;
    ctx.fillRect(0, -5, 24, 10);
    if (h.id === 'cap') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(26, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(26, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(26, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.id === 'thor') {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(20, -16, 4, 20);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(15, -24, 15, 11);
    }
    ctx.restore();
    ctx.restore();
  };

  // === START / LOOP ===
  const initBattle = useCallback(() => {
    const g = gameRef.current;
    if (g.rafId) cancelAnimationFrame(g.rafId);

    setEndResult(null);
    setScreen('battle');
    g.playing = true;
    g.projectiles = [];
    g.particles = [];
    g.floatTexts = [];
    g.screenShake = 0;
    g.matchTime = 0;
    g.totalDamageDealt = 0;

    g.doom = {
      name: 'DR. DOOM',
      x: 165,
      y: FLOOR_Y,
      vy: 0,
      grounded: true,
      hp: 600,
      maxHp: 600,
      cd: 0,
      specialCd: 0,
      shieldCd: 0,
      shieldTimer: 0,
      armRaise: 0,
      walkPhase: 0,
      hitFlash: 0
    };

    g.enemies = selectedIds.map((id, idx) => {
      const def = ROSTER.find((r) => r.id === id);
      return {
        ...def,
        maxHp: def.hp,
        hp: def.hp,
        baseX: 660 + idx * 92,
        x: 660 + idx * 92,
        y: FLOOR_Y,
        vy: 0,
        grounded: true,
        cd: 0.7 + idx * 0.55,
        recoil: 0,
        walkPhase: idx * 1.4,
        hitFlash: 0,
        alive: true
      };
    });

    g.lastTime = performance.now();

    const loop = (now) => {
      if (!g.playing) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const dt = Math.min(0.05, (now - g.lastTime) / 1000);
      g.lastTime = now;

      // UPDATE
      g.matchTime += dt;
      if (g.screenShake > 0) g.screenShake = Math.max(0, g.screenShake - dt * 32);

      let moveDir = 0;
      if (g.keys['ArrowLeft'] || g.keys['KeyA'] || g.touch.left) moveDir -= 1;
      if (g.keys['ArrowRight'] || g.keys['KeyD'] || g.touch.right) moveDir += 1;
      g.doom.x = Math.max(70, Math.min(540, g.doom.x + moveDir * 310 * dt));
      g.doom.walkPhase += Math.abs(moveDir) > 0 ? dt * 9 : dt * 2.2;

      g.doom.vy += GRAVITY * dt;
      g.doom.y += g.doom.vy * dt;
      if (g.doom.y >= FLOOR_Y) {
        g.doom.y = FLOOR_Y;
        g.doom.vy = 0;
        g.doom.grounded = true;
      }

      if (g.doom.cd > 0) g.doom.cd -= dt;
      if (g.doom.specialCd > 0) g.doom.specialCd -= dt;
      if (g.doom.shieldCd > 0) g.doom.shieldCd -= dt;
      if (g.doom.shieldTimer > 0) g.doom.shieldTimer -= dt;
      if (g.doom.armRaise > 0) g.doom.armRaise = Math.max(0, g.doom.armRaise - dt * 4);
      if (g.doom.hitFlash > 0) g.doom.hitFlash -= dt;

      if ((autoBlastRef.current || g.keys['Space']) && g.doom.cd <= 0) {
        fireDoomBlast(false);
        g.doom.cd = 0.28;
      }

      g.enemies.forEach((h, idx) => {
        if (!h.alive) return;
        h.walkPhase += dt * 3.5;
        h.x = h.baseX + Math.sin(g.matchTime * 1.4 + idx * 1.7) * 32;
        if (h.recoil > 0) h.recoil = Math.max(0, h.recoil - dt * 5);
        if (h.hitFlash > 0) h.hitFlash -= dt;

        h.cd -= dt;
        if (h.cd <= 0) {
          h.recoil = 1.0;
          const mx = h.x - 28;
          const my = h.y - (h.id === 'hulk' ? 76 : 64);
          playSound(h.id);
          spawnParticles(mx, my, h.blastColor, 5, 130);
          g.projectiles.push({
            owner: 'hero',
            type: h.id === 'cap' ? 'shield' : h.id,
            x: mx,
            y: my,
            vx: h.id === 'widow' ? -580 : h.id === 'ironman' ? -520 : -460,
            vy: 0,
            damage: h.damage,
            r: h.id === 'hulk' ? 11 : h.id === 'cap' ? 9 : 7,
            color: h.blastColor,
            spin: 0
          });
          h.cd = h.cooldown + Math.random() * 0.45;
        }
      });

      for (let i = g.projectiles.length - 1; i >= 0; i--) {
        const p = g.projectiles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.type === 'shield') p.spin = (p.spin || 0) + dt * 20;

        if (p.owner === 'doom') {
          let hitEnemy = false;
          for (const h of g.enemies) {
            if (!h.alive) continue;
            if (Math.abs(p.x - h.x) < 28 && p.y >= h.y - 102 && p.y <= h.y) {
              h.hp = Math.max(0, h.hp - p.damage);
              h.hitFlash = 0.08;
              g.totalDamageDealt += p.damage;
              spawnParticles(p.x, p.y, p.color, 9, 170);
              addFloatText(h.x, h.y - 105, `-${p.damage}`, '#4ade80');
              playSound('hit');
              if (h.hp <= 0) {
                h.alive = false;
                g.screenShake = 8;
                addFloatText(h.x, h.y - 125, 'DEFEATED!', '#facc15');
              }
              hitEnemy = true;
              break;
            }
          }
          if (hitEnemy) {
            g.projectiles.splice(i, 1);
            if (g.enemies.every((h) => !h.alive)) {
              g.playing = false;
              setEndResult({
                victory: true,
                time: g.matchTime.toFixed(1),
                damage: g.totalDamageDealt
              });
              return;
            }
            continue;
          }
        } else {
          if (Math.abs(p.x - g.doom.x) < 34 && p.y >= g.doom.y - 130 && p.y <= g.doom.y) {
            const reduced = g.doom.shieldTimer > 0 ? Math.round(p.damage * 0.2) : p.damage;
            g.doom.hp = Math.max(0, g.doom.hp - reduced);
            g.doom.hitFlash = 0.08;
            spawnParticles(p.x, p.y, g.doom.shieldTimer > 0 ? '#2dd4bf' : p.color, 7, 150);
            addFloatText(
              g.doom.x,
              g.doom.y - 135,
              `-${reduced}`,
              g.doom.shieldTimer > 0 ? '#2dd4bf' : '#f87171'
            );
            playSound('hit');
            g.projectiles.splice(i, 1);
            if (g.doom.hp <= 0) {
              g.playing = false;
              setEndResult({
                victory: false,
                time: g.matchTime.toFixed(1),
                damage: g.totalDamageDealt
              });
              return;
            }
            continue;
          }
        }

        if (p.x < -80 || p.x > canvas.width + 80 || p.y < -80 || p.y > canvas.height + 80) {
          g.projectiles.splice(i, 1);
        }
      }

      for (let i = g.particles.length - 1; i >= 0; i--) {
        const pt = g.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) g.particles.splice(i, 1);
      }
      for (let i = g.floatTexts.length - 1; i >= 0; i--) {
        const ft = g.floatTexts[i];
        ft.y -= 42 * dt;
        ft.life -= dt;
        if (ft.life <= 0) g.floatTexts.splice(i, 1);
      }

      // DRAW
      ctx.save();
      if (g.screenShake > 0) {
        ctx.translate(
          (Math.random() - 0.5) * g.screenShake,
          (Math.random() - 0.5) * g.screenShake
        );
      }
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#0a1f16');
      grad.addColorStop(0.65, '#13242e');
      grad.addColorStop(1, '#090d16');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(74, 222, 128, 0.14)';
      ctx.beginPath();
      ctx.arc(480, 110, 56, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      [80, 260, 440, 620, 820].forEach((px) => ctx.fillRect(px, 210, 38, FLOOR_Y - 210));

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, FLOOR_Y, canvas.width, canvas.height - FLOOR_Y);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, FLOOR_Y, canvas.width, 3);

      drawDoomPlayer(ctx, g.doom);
      g.enemies.forEach((h) => drawEnemyHero(ctx, h));

      g.projectiles.forEach((p) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.type === 'shield') {
          ctx.rotate(p.spin || 0);
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#1d4ed8';
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.35, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      g.particles.forEach((pt) => {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      ctx.font = 'bold 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      g.floatTexts.forEach((ft) => {
        ctx.globalAlpha = Math.min(1, ft.life * 2);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
      });
      ctx.globalAlpha = 1;

      // HUD
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.fillRect(20, 18, 340, 34);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 18, 340, 34);
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 13px system-ui';
      ctx.textAlign = 'left';
      ctx.fillText(`YOU: DR. DOOM  ${g.doom.hp} / ${g.doom.maxHp}`, 30, 32);
      ctx.fillStyle = '#334155';
      ctx.fillRect(30, 38, 320, 8);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(30, 38, 320 * (g.doom.hp / g.doom.maxHp), 8);

      g.enemies.forEach((h, i) => {
        const bx = 435 + i * 172;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(bx, 18, 160, 34);
        ctx.strokeStyle = h.alive ? h.color : '#475569';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, 18, 160, 34);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'left';
        ctx.fillText(`${h.name} (${h.hp})`, bx + 8, 32);
        ctx.fillStyle = '#334155';
        ctx.fillRect(bx + 8, 38, 144, 8);
        ctx.fillStyle = h.alive ? h.blastColor : '#64748b';
        ctx.fillRect(bx + 8, 38, 144 * (h.hp / h.maxHp), 8);
      });

      ctx.textAlign = 'left';
      ctx.font = 'bold 12px system-ui';
      ctx.fillStyle = g.doom.specialCd <= 0 ? '#facc15' : '#94a3b8';
      ctx.fillText(
        g.doom.specialCd <= 0 ? 'BARRAGE: READY (E)' : `BARRAGE: ${g.doom.specialCd.toFixed(1)}s`,
        22,
        72
      );
      ctx.fillStyle = g.doom.shieldCd <= 0 ? '#2dd4bf' : '#94a3b8';
      ctx.fillText(
        g.doom.shieldCd <= 0 ? 'SHIELD: READY (Q)' : `SHIELD: ${g.doom.shieldCd.toFixed(1)}s`,
        185,
        72
      );
      ctx.restore();

      g.rafId = requestAnimationFrame(loop);
    };

    g.rafId = requestAnimationFrame(loop);
  }, [selectedIds, fireDoomBlast, playSound]);

  // === KEYBOARD EVENTS ===
  useEffect(() => {
    const onKeyDown = (e) => {
      gameRef.current.keys[e.code] = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') jumpDoom();
      if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        triggerDoomBarrage();
      }
      if (e.code === 'KeyQ') triggerDoomShield();
      if (e.code === 'Space' && gameRef.current.playing) {
        e.preventDefault();
        fireDoomBlast(false);
      }
    };
    const onKeyUp = (e) => {
      gameRef.current.keys[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      if (gameRef.current.rafId) cancelAnimationFrame(gameRef.current.rafId);
    };
  }, [jumpDoom, triggerDoomBarrage, triggerDoomShield, fireDoomBlast]);

  const toggleHero = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      return prev.length < 3 ? [...prev, id] : [...prev.slice(1), id];
    });
  };

  const styles = {
    page: {
      background: 'radial-gradient(circle at top, #112a1f 0%, #090d16 70%)',
      color: '#f1f5f9',
      fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: 14
    },
    app: { width: '100%', maxWidth: 1020, display: 'flex', flexDirection: 'column', gap: 12 },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 10,
      background: '#131a2a',
      border: '1px solid #2a3757',
      borderRadius: 12,
      padding: '10px 16px'
    },
    btn: {
      background: '#1a243b',
      color: '#f1f5f9',
      border: '1px solid #2a3757',
      padding: '8px 13px',
      borderRadius: 8,
      fontWeight: 600,
      fontSize: '0.88rem',
      cursor: 'pointer'
    },
    primaryBtn: {
      background: 'linear-gradient(135deg, #16a34a, #15803d)',
      border: '1px solid #4ade80',
      color: '#fff',
      padding: '8px 16px',
      borderRadius: 8,
      fontWeight: 700,
      cursor: 'pointer'
    },
    toggleOn: { background: '#0f3d2e', border: '1px solid #22c55e', color: '#86efac' }
  };

  return (
    <div style={styles.page}>
      <div style={styles.app}>
        <header style={styles.header}>
          <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>
            <span style={{ color: '#22c55e' }}>DR. DOOM</span> vs. AVENGERS - SECRET WARS
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              style={{ ...styles.btn, ...(soundEnabled ? styles.toggleOn : {}) }}
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playSound('doom');
              }}
            >
              Sound: {soundEnabled ? 'ON' : 'OFF'}
            </button>
            {screen === 'battle' && (
              <>
                <button
                  style={styles.btn}
                  onClick={() => {
                    gameRef.current.playing = false;
                    setScreen('select');
                  }}
                >
                  Change Opponents
                </button>
                <button style={styles.btn} onClick={initBattle}>
                  Restart
                </button>
              </>
            )}
          </div>
        </header>

        {screen === 'select' ? (
          <section
            style={{
              background: '#131a2a',
              border: '1px solid #2a3757',
              borderRadius: 14,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 16
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.15rem', margin: 0 }}>
                You Control DR. DOOM — Pick 3 Avengers to Fight in Secret Wars!
              </h2>
              <div style={{ color: '#f59e0b', fontWeight: 700 }}>
                Opponents: {selectedIds.length} / 3
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                gap: 12
              }}
            >
              {ROSTER.map((hero) => {
                const isSelected = selectedIds.includes(hero.id);
                return (
                  <div
                    key={hero.id}
                    onClick={() => toggleHero(hero.id)}
                    style={{
                      background: isSelected
                        ? 'linear-gradient(180deg, #3b1922 0%, #1d1522 100%)'
                        : '#1a243b',
                      border: `2px solid ${isSelected ? '#ef4444' : '#2a3757'}`,
                      borderRadius: 12,
                      padding: 12,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      cursor: 'pointer'
                    }}
                  >
                    <span
                      style={{
                        background: hero.color,
                        color: '#fff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 99,
                        width: 'fit-content',
                        textTransform: 'uppercase'
                      }}
                    >
                      {hero.role}
                    </span>
                    <div style={{ fontSize: '1.05rem', fontWeight: 800 }}>{hero.name}</div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{hero.weapon}</div>
                    <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>
                      HP: <b>{hero.hp}</b> · AI Blast: <b>{hero.damage}</b>
                    </div>
                    <button
                      style={{
                        ...styles.btn,
                        marginTop: 'auto',
                        width: '100%',
                        fontSize: '0.78rem',
                        padding: '6px 8px',
                        background: '#0f172a'
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        playSound(hero.id);
                        setPreviewStatus(`Playing ${hero.name} — ${hero.soundLabel}!`);
                      }}
                    >
                      Preview Sound ({hero.soundLabel})
                    </button>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                background: '#0d1322',
                border: '1px solid #2a3757',
                borderRadius: 10,
                padding: 12
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  style={{ ...styles.primaryBtn, background: '#166534' }}
                  onClick={() => {
                    playSound('doom');
                    setPreviewStatus('Playing Dr. Doom — Plasma Blast Sweep!');
                  }}
                >
                  Preview Dr. Doom Plasma
                </button>
                <span style={{ fontSize: '0.85rem', color: '#86efac', fontWeight: 600 }}>
                  {previewStatus}
                </span>
              </div>
              <button
                style={{ ...styles.primaryBtn, fontSize: '1rem', padding: '10px 22px' }}
                disabled={selectedIds.length !== 3}
                onClick={() => {
                  ensureAudio();
                  initBattle();
                }}
              >
                Play as Dr. Doom
              </button>
            </div>
          </section>
        ) : (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                borderRadius: 14,
                overflow: 'hidden',
                border: '2px solid #2a3757',
                background: '#090d16'
              }}
            >
              <canvas
                ref={canvasRef}
                width={960}
                height={540}
                style={{ display: 'block', width: '100%', height: 'auto' }}
              />
              {endResult && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(9, 13, 22, 0.78)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 12,
                    textAlign: 'center',
                    padding: 20
                  }}
                >
                  <h2
                    style={{
                      fontSize: '2rem',
                      margin: 0,
                      color: endResult.victory ? '#4ade80' : '#f87171'
                    }}
                  >
                    {endResult.victory
                      ? 'VICTORY! AVENGERS CRUSHED'
                      : 'DEFEAT! DR. DOOM FALLEN'}
                  </h2>
                  <p style={{ color: '#cbd5e1', margin: 0 }}>
                    Time: {endResult.time}s · Total Damage Dealt: {endResult.damage}
                  </p>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button style={styles.primaryBtn} onClick={initBattle}>
                      Play Again
                    </button>
                    <button style={styles.btn} onClick={() => setScreen('select')}>
                      Change Opponents
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                background: '#131a2a',
                border: '1px solid #2a3757',
                borderRadius: 12,
                padding: '10px 14px'
              }}
            >
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  style={styles.btn}
                  onMouseDown={() => (gameRef.current.touch.left = true)}
                  onMouseUp={() => (gameRef.current.touch.left = false)}
                  onMouseLeave={() => (gameRef.current.touch.left = false)}
                  onTouchStart={() => (gameRef.current.touch.left = true)}
                  onTouchEnd={() => (gameRef.current.touch.left = false)}
                >
                  ◀ Move Left
                </button>
                <button style={styles.btn} onClick={jumpDoom}>
                  ▲ Jump
                </button>
                <button
                  style={styles.btn}
                  onMouseDown={() => (gameRef.current.touch.right = true)}
                  onMouseUp={() => (gameRef.current.touch.right = false)}
                  onMouseLeave={() => (gameRef.current.touch.right = false)}
                  onTouchStart={() => (gameRef.current.touch.right = true)}
                  onTouchEnd={() => (gameRef.current.touch.right = false)}
                >
                  Move Right ▶
                </button>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  style={styles.primaryBtn}
                  onClick={() => {
                    ensureAudio();
                    fireDoomBlast(false);
                  }}
                >
                  Plasma Blast (Space)
                </button>
                <button
                  style={{ ...styles.btn, background: '#7c3aed', borderColor: '#a78bfa' }}
                  onClick={() => {
                    ensureAudio();
                    triggerDoomBarrage();
                  }}
                >
                  Doom Barrage (E)
                </button>
                <button
                  style={{ ...styles.btn, background: '#0f766e', borderColor: '#2dd4bf' }}
                  onClick={() => {
                    ensureAudio();
                    triggerDoomShield();
                  }}
                >
                  Shield (Q)
                </button>
                <button
                  style={{ ...styles.btn, ...(autoBlast ? styles.toggleOn : {}) }}
                  onClick={() => setAutoBlast((v) => !v)}
                >
                  Auto-Blast: {autoBlast ? 'ON' : 'OFF'}
                </button>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Keys: A/D or Arrows to move · W/Up to jump · Space to blast · E for Barrage · Q for Mystic Shield
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
