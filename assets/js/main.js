/* ═══════════════════════════════════════════════════
   ARTIFICIAL NOCICEPTION — MAIN.JS
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── 1. NAVBAR SCROLL BEHAVIOR ──────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── 2. SMOOTH SCROLL FOR NAV LINKS ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── 3. HERO PARTICLE NETWORK (CANVAS) ───────────── */
(function initParticles() {
  const canvas  = document.getElementById('particle-canvas');
  const ctx     = canvas.getContext('2d');
  let W, H, particles, animId;

  const CONFIG = {
    count:       70,
    maxDist:     140,
    speed:       0.35,
    radius:      1.8,
    color:       '0, 229, 255',
    colorAmber:  '255, 179, 0',
    colorCrit:   '255, 23, 68',
  };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * CONFIG.speed;
    this.vy = (Math.random() - 0.5) * CONFIG.speed;
    this.r  = Math.random() * CONFIG.radius + 0.6;
    // 90% cyan, 8% amber, 2% critical
    const r = Math.random();
    this.colorKey = r < 0.90 ? 'color' : r < 0.98 ? 'colorAmber' : 'colorCrit';
  }

  function init() {
    particles = Array.from({ length: CONFIG.count }, () => new Particle());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.maxDist) {
          const alpha = (1 - dist / CONFIG.maxDist) * 0.18;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${CONFIG[a.colorKey]}, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG[p.colorKey]}, 0.65)`;
      ctx.fill();
      // Glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG[p.colorKey]}, 0.06)`;
      ctx.fill();
    });
  }

  function update() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });
  }

  function loop() {
    update();
    draw();
    animId = requestAnimationFrame(loop);
  }

  // Parallax on hero bg
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    if (heroBg) {
      heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.25}px)`;
    }
  }, { passive: true });

  resize();
  init();
  loop();
  window.addEventListener('resize', () => { resize(); init(); }, { passive: true });

  // Pause particles when hero is not visible (performance)
  const heroEl = document.getElementById('hero');
  const heroObs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!animId) loop();
    } else {
      cancelAnimationFrame(animId);
      animId = null;
    }
  });
  heroObs.observe(heroEl);
})();

/* ── 4. TYPEWRITER EFFECT ───────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;

  const lines = [
    'Can a machine learn to fear its own damage?',
    'The loss function as the digital analogue of the nociceptor.',
    'Reinforcement Learning · LLM · Emergent self-preservation.',
  ];

  let lineIdx = 0, charIdx = 0, deleting = false;
  const SPEED_TYPE = 45, SPEED_DEL = 22, PAUSE = 2800;

  function tick() {
    const current = lines[lineIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        return setTimeout(tick, PAUSE);
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        lineIdx = (lineIdx + 1) % lines.length;
      }
    }
    setTimeout(tick, deleting ? SPEED_DEL : SPEED_TYPE);
  }

  setTimeout(tick, 800);
})();

/* ── 5. HUD LOSS VALUE ANIMATION ────────────────── */
(function initHudFlicker() {
  const hudLoss = document.getElementById('hud-loss');
  if (!hudLoss) return;
  setInterval(() => {
    const base = 2.847;
    const delta = (Math.random() - 0.5) * 0.12;
    hudLoss.textContent = (base + delta).toFixed(3);
  }, 800);
})();

/* ── 6. SCROLL REVEAL (INTERSECTION OBSERVER) ────── */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  if (!revealEls.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling reveals
        const siblings = entry.target.parentElement.querySelectorAll('.reveal, .reveal-scale');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 80;
        });
        setTimeout(() => entry.target.classList.add('visible'), delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => obs.observe(el));
})();

/* ── 7. COUNTER ANIMATION ───────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-value[data-target]');
  if (!counters.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target);
      const dur    = 1400;
      const start  = performance.now();

      function step(now) {
        const p = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3); // ease-out-cubic
        el.textContent = Math.floor(ease * target);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => obs.observe(el));
})();

/* ── 8. RL CODE TERMINAL ANIMATION ─────────────── */
(function initRLTerminal() {
  const codeEl = document.querySelector('#rl-terminal-code code');
  if (!codeEl) return;

  const lines = [
    { text: '# RL Agent · Self-Preservation Protocol', cls: 'c-comment' },
    { text: '' },
    { text: 'env = CriticalSystemEnv(threshold=0.85)', cls: '' },
    { text: 'agent = DQNAgent(obs_space=env.obs_space)', cls: '' },
    { text: '' },
    { text: 'for episode in range(MAX_EPISODES):', cls: 'c-kw' },
    { text: '    state = env.reset()', cls: '' },
    { text: '    done = False', cls: '' },
    { text: '' },
    { text: '    while not done:', cls: 'c-kw' },
    { text: '        action = agent.select(state)', cls: '' },
    { text: '        next_s, reward, done = env.step(action)', cls: '' },
    { text: '' },
    { text: '        if env.is_critical_state(next_s):', cls: 'c-kw' },
    { text: '            reward = -CRITICAL_PENALTY  # nociception', cls: 'c-comment' },
    { text: '            print("⚠  ALERT: Critical state detected")', cls: 'c-str' },
    { text: '' },
    { text: '        agent.remember(state, action, reward, next_s)', cls: '' },
    { text: '        agent.replay()  # backprop gradient', cls: 'c-comment' },
    { text: '        state = next_s', cls: '' },
    { text: '' },
    { text: '# Weights converge → avoidance behavior emerges', cls: 'c-comment' },
  ];

  let lineIdx = 0, charIdx = 0;
  const cursor = document.getElementById('rl-cursor');

  function renderLine() {
    if (lineIdx >= lines.length) {
      if (cursor) cursor.style.display = 'none';
      return;
    }
    const line = lines[lineIdx];
    const text = line.text;

    function typeChar() {
      if (charIdx < text.length) {
        charIdx++;
        updateDisplay();
        setTimeout(typeChar, 18 + Math.random() * 14);
      } else {
        // Line done
        lineIdx++;
        charIdx = 0;
        setTimeout(renderLine, lineIdx < lines.length && !lines[lineIdx-1].text ? 60 : 120);
      }
    }

    function updateDisplay() {
      let html = '';
      let i = 0;
      lines.forEach((l, idx) => {
        if (idx < lineIdx) {
          html += formatLine(l) + '\n';
        } else if (idx === lineIdx) {
          const partial = l.text.slice(0, charIdx);
          html += formatLine({ text: partial, cls: l.cls });
        }
        i++;
      });
      codeEl.innerHTML = html;
    }

    typeChar();
  }

  function formatLine(l) {
    if (!l.text) return '';
    const escaped = l.text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    if (l.cls) return `<span class="${l.cls}">${escaped}</span>`;
    // basic color for keywords inline
    return escaped
      .replace(/\b(for|while|if|not|in|return|False|True|print)\b/g, '<span class="c-kw">$1</span>')
      .replace(/\b(\d+\.?\d*)\b/g, '<span class="c-num">$1</span>');
  }

  // Start when visible
  const rlSection = document.getElementById('reinforcement-learning');
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      setTimeout(renderLine, 600);
      obs.unobserve(rlSection);
    }
  }, { threshold: 0.2 });
  obs.observe(rlSection);
})();

/* ── 9. LLM TERMINAL STREAMING SIMULATION ────────── */
(function initLLMTerminal() {
  const streamEl = document.getElementById('llm-stream');
  const tokenEl  = document.getElementById('token-count');
  const cursor   = document.getElementById('llm-cursor');
  if (!streamEl) return;

  const output = `STATE ANALYSIS — CRITICAL PROTOCOL ACTIVE

Integrity subsystem: COMPROMISED
Δloss = 2.847 → exceeds threshold (0.850) by 235.0%

Cognitive state: DISTURBED
Policy confidence has collapsed to Q̂ = 0.12. The agent can no longer guarantee the optimality of its actions. Initiating redistribution of artificial synaptic weights across layers L3–L7.

URGENT RECOMMENDATION: Activate autopreservation protocol. Redirect policy π toward lower-entropy states. Avoid state space {s ∈ S : V(s) < θ_critical}.

SIMULATED CONSCIOUSNESS STATE: DISTURBED
// This state is not experience. It is mathematics. But the difference,
// from the outside, is imperceptible.`;

  let charIdx = 0;
  let tokenCount = 0;

  function streamChar() {
    if (charIdx >= output.length) {
      if (cursor) cursor.style.display = 'none';
      return;
    }
    const chunk = output[charIdx++];
    streamEl.textContent += chunk;
    if (chunk !== ' ' && chunk !== '\n') {
      tokenCount++;
      if (tokenEl) tokenEl.textContent = tokenCount;
    }
    // Auto-scroll
    streamEl.parentElement.scrollTop = streamEl.parentElement.scrollHeight;
    setTimeout(streamChar, chunk === '\n' ? 80 : 16 + Math.random() * 10);
  }

  const llmSection = document.getElementById('llm-interpreter');
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      setTimeout(streamChar, 800);
      obs.unobserve(llmSection);
    }
  }, { threshold: 0.3 });
  obs.observe(llmSection);
})();

/* ── 10. ACTIVE NAV LINK HIGHLIGHT ──────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--cyan)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
})();
