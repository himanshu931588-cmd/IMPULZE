/**
 * IMPULZE Application Controller
 * Manages Web Audio SFX, 3D HUD controls, IMPULZE OS interactive terminal,
 * event filtering, modals, scroll-spy navigation, and mobile menu.
 */

const LINKS = {
  whatsapp: 'https://chat.whatsapp.com/IpTfIdTS9Bm5WBO43zczS9',
  instagram: 'https://www.instagram.com/devimpulze/',
  linkedin: 'https://www.linkedin.com/company/144152111/',
  email: 'devimpulze@gmail.com'
};

// --- 1. Optional Procedural Web Audio Synthesizer ---
class CyberAudio {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled && !this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.enabled && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.enabled) this.playTone(740, 980, 0.06, 'sine', 0.05);
    return this.enabled;
  }

  playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.04) {
    if (!this.enabled || !this.ctx) return;
    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (_) {}
  }

  click() {
    this.playTone(960, 420, 0.055, 'triangle', 0.05);
  }

  warp() {
    this.playTone(220, 880, 0.18, 'sawtooth', 0.035);
  }
}

const sfx = new CyberAudio();

// --- 2. Toast Utility ---
function showToast(message) {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// --- 3. Modal Content Registry & Controller ---
const MODAL_DATA = {
  hackathons: {
    eyebrow: 'TRACK 01 • FLAGSHIP SPRINT',
    title: 'Hackathons & HackSprints',
    html: `
      <p>Form squads of 2–4 builders and ship working prototypes in 36 hours across high-impact domains.</p>
      <ul class="modal-list">
        <li><strong>AI &amp; Autonomous Agents</strong><span>RAG pipelines, developer tools, and multimodal workflows.</span></li>
        <li><strong>FinTech &amp; Smart EdTech</strong><span>Accessible learning platforms and real-time financial utilities.</span></li>
        <li><strong>HealthTech &amp; Civic Tech</strong><span>Diagnostic aids, campus safety, and sustainability monitors.</span></li>
      </ul>
      <a href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn-primary full-width">Join Squad Matching on WhatsApp</a>
    `
  },
  workshops: {
    eyebrow: 'TRACK 02 • HANDS-ON LABS',
    title: 'Technical Workshops',
    html: `
      <p>Live code-along sessions focused on shipping production skills — never passive slide decks.</p>
      <ul class="modal-list">
        <li><strong>Generative AI &amp; LLMs in Production</strong><span>Vector databases, tool calling, and deploying reliable AI APIs.</span></li>
        <li><strong>Full-Stack &amp; System Design</strong><span>Microservices, Docker containers, caching, and database indexing.</span></li>
        <li><strong>Frontend Craft &amp; WebGL</strong><span>Modern CSS architecture, performance profiling, and Three.js motion.</span></li>
      </ul>
      <a href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn-primary full-width">Get Workshop Alerts on WhatsApp</a>
    `
  },
  opensource: {
    eyebrow: 'TRACK 03 • COLLABORATIVE ENGINEERING',
    title: 'Open Source Labs',
    html: `
      <p>Work in real GitHub workflows with issue triage, code reviews, CI checks, and collaborative releases.</p>
      <ul class="modal-list">
        <li><strong>Community Tooling</strong><span>Build campus utilities, event bots, and developer starter kits.</span></li>
        <li><strong>First-PR Mentorship</strong><span>Guided onboarding for newcomers making their first open-source pull request.</span></li>
      </ul>
      <a href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn-primary full-width">Join Open Source Lab Channel</a>
    `
  },
  amas: {
    eyebrow: 'TRACK 04 • INDUSTRY CONNECTIONS',
    title: 'Tech AMAs &amp; Fireside Chats',
    html: `
      <p>Unfiltered conversations with founders, senior engineers, and alumni on career paths and engineering craft.</p>
      <ul class="modal-list">
        <li><strong>Portfolio &amp; Resume Teardowns</strong><span>Direct feedback on GitHub projects and technical storytelling.</span></li>
        <li><strong>Engineering Culture</strong><span>How fast-moving teams design, test, and ship real software.</span></li>
      </ul>
      <a href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer" class="btn-primary full-width">See Session Recaps @devimpulze</a>
    `
  },
  ca: {
    eyebrow: 'LEADERSHIP • CAMPUS CHAPTERS',
    title: 'Become an IMPULZE Campus Ambassador',
    html: `
      <p>Represent IMPULZE at your college, bring hands-on developer culture to your peers, and grow your leadership track record.</p>
      <ul class="modal-list">
        <li><strong>Official Perks &amp; Certificates</strong><span>Verified Campus Lead credential, speaker access, and exclusive community merch.</span></li>
        <li><strong>Direct Core Mentorship</strong><span>Work side-by-side with IMPULZE leads to run campus workshops and hack sprints.</span></li>
      </ul>
      <a href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn-primary full-width">Apply via WhatsApp Community</a>
    `
  },
  help: {
    eyebrow: 'CONNECT • ASK IMPULZE',
    title: 'Have a question or proposal?',
    html: `
      <p>Want to collaborate on a college event, pitch a workshop topic, or join a hackathon squad? Reach us directly:</p>
      <a href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp full-width">Message on WhatsApp Community</a>
      <a href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer" class="btn-instagram full-width">DM @devimpulze on Instagram</a>
      <a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer" class="btn-linkedin full-width">Follow IMPULZE on LinkedIn</a>
      <a href="mailto:${LINKS.email}" class="btn-ghost full-width">Email ${LINKS.email}</a>
    `
  }
};

function initModals() {
  const overlay = document.getElementById('detail-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const eyebrowEl = document.getElementById('modal-eyebrow');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');

  function openModal(key) {
    const data = MODAL_DATA[key];
    if (!data || !overlay) return;
    sfx.click();
    eyebrowEl.textContent = data.eyebrow;
    titleEl.innerHTML = data.title;
    bodyEl.innerHTML = data.html;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    closeBtn.focus();
  }

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-program]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.program));
  });

  const caBtn = document.getElementById('open-ca-modal-btn');
  const eventCaBtn = document.getElementById('event-ca-trigger');
  const helpBtn = document.getElementById('floating-help-btn');

  if (caBtn) caBtn.addEventListener('click', () => openModal('ca'));
  if (eventCaBtn) eventCaBtn.addEventListener('click', () => openModal('ca'));
  if (helpBtn) helpBtn.addEventListener('click', () => openModal('help'));

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) {
      closeModal();
    }
  });
}

// --- 4. IMPULZE OS Interactive Terminal ---
function initTerminal(universe) {
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  if (!form || !input || !output) return;

  const history = [];
  let historyIdx = -1;

  function appendLine(text, cls = '') {
    const line = document.createElement('div');
    line.className = `term-line ${cls}`.trim();
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  const COMMANDS = {
    help: () => {
      appendLine('Available commands:', 'coral');
      appendLine('  about     — What IMPULZE is about');
      appendLine('  mission   — Our 4 foundational pillars');
      appendLine('  events    — Upcoming HackSprint & workshops');
      appendLine('  ca        — Campus Ambassador program details');
      appendLine('  whatsapp  — Open official WhatsApp community link');
      appendLine('  insta     — Open Instagram @devimpulze');
      appendLine('  linkedin  — Open official IMPULZE LinkedIn page');
      appendLine('  warp      — Toggle 3D Quantum Core warp speed');
      appendLine('  clear     — Clear terminal screen');
    },
    about: () => {
      appendLine('IMPULZE • Student-Driven Tech Community', 'coral');
      appendLine('Bringing together curious minds, passionate learners, and future innovators through hackathons, workshops, and open-source labs.');
    },
    mission: () => {
      appendLine('PILLARS: [01] Connect  [02] Create  [03] Collaborate  [04] Grow', 'success');
    },
    events: () => {
      appendLine('2027 LAUNCH ROADMAP:', 'coral');
      appendLine('• Jan 2027: Community Kickoff AMA (Coming Soon)');
      appendLine('• Feb 2027: First Hands-On Workshop (Topic Poll Open)');
      appendLine('• Mar 2027: IMPULZE HackSprint 2027 (36hr Hybrid Sprint)');
    },
    ca: () => {
      appendLine('CAMPUS AMBASSADOR PROGRAM:', 'coral');
      appendLine('Lead IMPULZE at your college. Earn mentorship, verified certificates, and flagship event access.');
    },
    whatsapp: () => {
      appendLine(`WhatsApp Invite -> ${LINKS.whatsapp}`, 'success');
      window.open(LINKS.whatsapp, '_blank', 'noopener,noreferrer');
    },
    insta: () => {
      appendLine(`Instagram -> ${LINKS.instagram}`, 'success');
      window.open(LINKS.instagram, '_blank', 'noopener,noreferrer');
    },
    linkedin: () => {
      appendLine(`LinkedIn -> ${LINKS.linkedin}`, 'success');
      window.open(LINKS.linkedin, '_blank', 'noopener,noreferrer');
    },
    warp: () => {
      if (universe) {
        const active = universe.toggleWarp();
        const warpBtn = document.getElementById('btn-warp-pulse');
        if (warpBtn) warpBtn.classList.toggle('active', active);
        sfx.warp();
        appendLine(`Quantum Core Warpfield: ${active ? 'ENGAGED' : 'STANDARD'}`, active ? 'coral' : 'muted');
      } else {
        appendLine('3D engine not active on this device.', 'muted');
      }
    },
    clear: () => {
      output.innerHTML = '';
      appendLine('Terminal cleared. Type "help" for commands.', 'muted');
    }
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    sfx.click();
    appendLine(`dev@impulze:~$ ${cmd}`, 'muted');
    history.unshift(cmd);
    historyIdx = -1;

    if (COMMANDS[cmd]) {
      COMMANDS[cmd]();
    } else {
      appendLine(`Command not found: "${cmd}". Type "help" for available commands.`, 'coral');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && history.length > 0) {
      e.preventDefault();
      historyIdx = Math.min(historyIdx + 1, history.length - 1);
      input.value = history[historyIdx];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      historyIdx = Math.max(historyIdx - 1, -1);
      input.value = historyIdx === -1 ? '' : history[historyIdx];
    }
  });

  document.querySelectorAll('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      runCommand(chip.dataset.cmd || '');
    });
  });
}

// --- 5. Vibecoded Interactive Logo ("Logo as an Interface") & 3D HUD ---
function initCoreHUD(universe) {
  const warpBtn = document.getElementById('btn-warp-pulse');
  const expandBtn = document.getElementById('btn-explode-core');
  const wireBtn = document.getElementById('btn-wireframe-toggle');
  const autoBtn = document.getElementById('btn-auto-glide');

  const stageBox = document.getElementById('stage-canvas-box');
  const track = document.getElementById('logo-slider-track');
  const thumb = document.getElementById('logo-slider-thumb');
  const sparkle = thumb ? thumb.querySelector('.thumb-sparkle') : null;
  const readoutEl = document.getElementById('logo-scrub-readout');
  const drumEl = document.getElementById('logo-word-drum');
  const tickerEl = document.getElementById('logo-verb-ticker');
  const canvas = document.getElementById('logo-mosaic-canvas');

  if (wireBtn && universe) {
    wireBtn.classList.toggle('active', universe.isWireframe);
  }

  // Drum & Ticker vocabularies tailored to IMPULZE
  const DRUM_WORDS = ['HACK', 'CONNECT', 'CREATE', 'COLLABORATE', 'GROW', 'BUILD', 'OPEN SOURCE', 'SHIP'];
  const TICKER_VERBS = ['CONNECT', 'CREATE', 'COLLABORATE', 'GROW', 'HACK', 'WORKSHOPS', 'BUILD', 'MENTOR', 'SHIP', 'LEARN', 'IMPULZE'];

  const drumNodes = [];
  if (drumEl) {
    drumEl.innerHTML = '';
    DRUM_WORDS.forEach((word) => {
      const span = document.createElement('span');
      span.className = 'drum-word';
      span.textContent = word;
      drumEl.appendChild(span);
      drumNodes.push(span);
    });
  }

  const tickerNodes = [];
  if (tickerEl) {
    tickerEl.innerHTML = '';
    TICKER_VERBS.forEach((verb) => {
      const span = document.createElement('span');
      span.className = 'ticker-verb';
      span.textContent = verb;
      tickerEl.appendChild(span);
      tickerNodes.push(span);
    });
  }

  // Pre-render chiaroscuro coral/teal/cream painterly artwork into an offscreen canvas
  let artCanvas = null;
  function buildArtBuffer(w, h) {
    const off = document.createElement('canvas');
    off.width = Math.max(1, w);
    off.height = Math.max(1, h);
    const octx = off.getContext('2d');
    if (!octx) return off;

    octx.fillStyle = '#090B10';
    octx.fillRect(0, 0, w, h);

    // Painterly teal & burnt coral atmospheric washes (echoing Vibecoded chiaroscuro + IMPULZE coral)
    const g1 = octx.createRadialGradient(w * 0.22, h * 0.35, 10, w * 0.22, h * 0.35, w * 0.55);
    g1.addColorStop(0, 'rgba(54, 130, 140, 0.72)');
    g1.addColorStop(0.55, 'rgba(26, 66, 77, 0.32)');
    g1.addColorStop(1, 'rgba(9, 11, 16, 0)');
    octx.fillStyle = g1;
    octx.fillRect(0, 0, w, h);

    const g2 = octx.createRadialGradient(w * 0.78, h * 0.65, 8, w * 0.78, h * 0.65, w * 0.58);
    g2.addColorStop(0, 'rgba(255, 83, 83, 0.78)');
    g2.addColorStop(0.45, 'rgba(217, 93, 36, 0.42)');
    g2.addColorStop(1, 'rgba(9, 11, 16, 0)');
    octx.fillStyle = g2;
    octx.fillRect(0, 0, w, h);

    const g3 = octx.createRadialGradient(w * 0.35, h * 0.2, 4, w * 0.35, h * 0.2, w * 0.28);
    g3.addColorStop(0, 'rgba(236, 229, 216, 0.38)');
    g3.addColorStop(1, 'rgba(236, 229, 216, 0)');
    octx.fillStyle = g3;
    octx.fillRect(0, 0, w, h);

    // Subtle vertical impasto brushstroke textures
    for (let i = 0; i < 42; i++) {
      const rx = ((i * 73) % 100) / 100 * w;
      const ry = ((i * 41) % 100) / 100 * h;
      const rw = 18 + (i % 5) * 14;
      const rh = 34 + (i % 4) * 28;
      octx.fillStyle = i % 3 === 0
        ? 'rgba(255, 83, 83, 0.09)'
        : (i % 3 === 1 ? 'rgba(91, 163, 168, 0.08)' : 'rgba(236, 229, 216, 0.05)');
      octx.fillRect(rx - rw / 2, ry - rh / 2, rw, rh);
    }
    return off;
  }

  function resizeCanvas() {
    if (!canvas || !stageBox) return;
    const rect = stageBox.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    artCanvas = buildArtBuffer(canvas.width, canvas.height);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Slider state
  let currentT = 0.14;
  let targetT = 0.14;
  let autoGlide = true;
  let isDraggingSlider = false;
  let glidePhase = 0.35;

  function setAutoGlide(next) {
    autoGlide = next;
    if (autoBtn) autoBtn.classList.toggle('active', autoGlide);
  }

  function drawCanvasScene(t) {
    if (!canvas || !artCanvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#08090D';
    ctx.fillRect(0, 0, w, h);

    // Phase A (t 0..0.55): Staggered Mosaic Tile Scrubbing
    const cols = 6;
    const rows = 3;
    const tileW = w / cols;
    const tileH = h / rows;

    ctx.save();
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const order = ((c * 0.65 + r * 0.35) / (cols * 0.65 + rows * 0.35));
        const localProgress = Math.max(0, Math.min(1, (t * 1.45 - order * 0.55) * 1.8));
        if (localProgress <= 0.01) continue;

        const sx = c * tileW;
        const sy = r * tileH;
        const drawH = tileH * localProgress;

        ctx.globalAlpha = 0.25 + localProgress * 0.7;
        ctx.drawImage(
          artCanvas,
          sx, sy + (tileH - drawH) * 0.5, tileW, drawH,
          sx, sy + (tileH - drawH) * 0.5, tileW - 1, drawH - 1
        );
      }
    }
    ctx.restore();

    // Phase B (t 0.35..1.0): Centered 4-Point Concave Star Iris Reveal (echoing thumb ✦)
    if (t > 0.32) {
      const starNorm = Math.min(1, (t - 0.32) / 0.68);
      const radius = (0.15 + starNorm * 0.95) * Math.max(w, h) * 0.72;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const inner = radius * 0.26;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy - radius);
      ctx.quadraticCurveTo(cx + inner * 0.35, cy - inner * 0.35, cx + radius, cy);
      ctx.quadraticCurveTo(cx + inner * 0.35, cy + inner * 0.35, cx, cy + radius);
      ctx.quadraticCurveTo(cx - inner * 0.35, cy + inner * 0.35, cx - radius, cy);
      ctx.quadraticCurveTo(cx - inner * 0.35, cy - inner * 0.35, cx, cy - radius);
      ctx.closePath();

      ctx.strokeStyle = `rgba(255, 83, 83, ${0.45 * (1 - starNorm * 0.4)})`;
      ctx.lineWidth = Math.max(1.5, w * 0.003);
      ctx.stroke();

      ctx.clip();
      ctx.globalAlpha = 0.55 + starNorm * 0.45;
      ctx.drawImage(artCanvas, 0, 0);
      ctx.restore();
    }
  }

  function renderLogoState(t) {
    // 1. Move hero capsule thumb
    if (track && thumb) {
      const maxTravel = Math.max(1, track.clientWidth - thumb.offsetWidth);
      thumb.style.transform = `translate(${t * maxTravel}px, -50%)`;
      track.setAttribute('aria-valuenow', String(Math.round(t * 100)));
    }
    if (sparkle) {
      sparkle.style.transform = `rotate(${t * 180}deg) scale(${0.92 + Math.sin(t * Math.PI) * 0.2})`;
    }

    // 2. Rotate 3D Cylindrical Word Drum (kept subtle & pushed clear of center wordmark)
    const centerIndex = t * (DRUM_WORDS.length - 1);
    drumNodes.forEach((node, idx) => {
      const dist = idx - centerIndex;
      const angle = dist * 0.58;
      const yOffset = Math.sin(angle) * 145;
      const scale = Math.max(0.55, Math.cos(angle) * 1.0);
      const nearCenter = Math.max(0, 1 - Math.abs(dist) / 1.1);
      const baseOpacity = Math.abs(angle) > 1.35 ? 0 : Math.max(0, Math.cos(angle) * 0.17);
      const opacity = baseOpacity * (1 - nearCenter * 0.85);

      node.style.opacity = opacity.toFixed(3);
      node.style.transform = `translate(-50%, calc(-50% + ${yOffset.toFixed(1)}px)) rotateX(${(-angle * 28).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    });

    // 4. Sync Bottom Vertical Ticker & Stage Readout
    const activeVerbIdx = Math.min(TICKER_VERBS.length - 1, Math.round(t * (TICKER_VERBS.length - 1)));
    tickerNodes.forEach((node, idx) => {
      node.classList.toggle('active', idx === activeVerbIdx);
    });
    if (readoutEl) {
      readoutEl.textContent = `${TICKER_VERBS[activeVerbIdx]} • ${String(Math.round(t * 100)).padStart(2, '0')}%`;
    }

    // 5. Render Canvas Mosaic + Star Iris Reveal
    drawCanvasScene(t);

    // 6. Sync 3D Quantum Core
    if (universe) {
      universe.setLogoScrub(t);
    }
  }

  function scrubFromClientX(clientX) {
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (clientX - rect.left) / Math.max(1, rect.width);
    targetT = Math.max(0, Math.min(1, ratio));
  }

  if (track) {
    track.addEventListener('pointerdown', (e) => {
      isDraggingSlider = true;
      setAutoGlide(false);
      track.classList.add('dragging');
      track.setPointerCapture(e.pointerId);
      scrubFromClientX(e.clientX);
      sfx.click();
    });

    track.addEventListener('pointermove', (e) => {
      if (!isDraggingSlider) return;
      scrubFromClientX(e.clientX);
    });

    const stopDrag = () => {
      isDraggingSlider = false;
      track.classList.remove('dragging');
    };
    track.addEventListener('pointerup', stopDrag);
    track.addEventListener('pointercancel', stopDrag);

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        setAutoGlide(false);
        targetT = Math.min(1, targetT + 0.06);
        sfx.click();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        setAutoGlide(false);
        targetT = Math.max(0, targetT - 0.06);
        sfx.click();
      }
    });
  }

  // Dragging elsewhere in the stage box orbits the 3D Quantum Core
  if (stageBox && universe) {
    let orbiting = false;
    let lastX = 0;
    let lastY = 0;

    stageBox.addEventListener('pointerdown', (e) => {
      if (track && (e.target === track || track.contains(e.target))) return;
      orbiting = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!orbiting) return;
      universe.addDragRotation(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      orbiting = false;
    });
  }

  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      setAutoGlide(!autoGlide);
      sfx.click();
    });
  }

  if (warpBtn && universe) {
    warpBtn.addEventListener('click', () => {
      const active = universe.toggleWarp();
      warpBtn.classList.toggle('active', active);
      sfx.warp();
    });
  }

  if (expandBtn && universe) {
    expandBtn.addEventListener('click', () => {
      const active = universe.toggleExpand();
      expandBtn.classList.toggle('active', active);
      sfx.click();
    });
  }

  if (wireBtn && universe) {
    wireBtn.addEventListener('click', () => {
      const active = universe.toggleWireframe();
      wireBtn.classList.toggle('active', active);
      sfx.click();
    });
  }

  // Smooth RAF loop for logo slider + auto-glide
  function tickLogo() {
    if (autoGlide && !isDraggingSlider) {
      glidePhase += 0.0085;
      targetT = 0.5 + 0.45 * Math.sin(glidePhase);
    }
    currentT += (targetT - currentT) * 0.14;
    renderLogoState(currentT);
    requestAnimationFrame(tickLogo);
  }
  tickLogo();
}

// --- 6. Event Category Filter ---
function initEventFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('#events-grid .event-card');
  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      sfx.click();
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.filter;
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

// --- 6b. Interactive First Event Poll & Topic Request ---
function initEventPoll() {
  const optionsWrap = document.getElementById('poll-options');
  const totalBadge = document.getElementById('poll-total-badge');
  const statusText = document.getElementById('poll-status-text');
  const customForm = document.getElementById('poll-custom-form');
  const customInput = document.getElementById('poll-custom-input');
  const customChips = document.getElementById('poll-custom-chips');
  if (!optionsWrap) return;

  const STORAGE_KEY = 'impulze_event_poll_v1';
  const LABELS = {
    genai: 'GenAI Workshop',
    minihack: 'Mini Hackathon',
    opensource: 'Open Source Intro',
    ama: 'Career AMA'
  };

  let state = {
    counts: { genai: 0, minihack: 0, opensource: 0, ama: 0 },
    userVote: null,
    customTopics: []
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && saved.counts) {
      state.counts = { ...state.counts, ...saved.counts };
      state.userVote = typeof saved.userVote === 'string' && LABELS[saved.userVote] ? saved.userVote : null;
      state.customTopics = Array.isArray(saved.customTopics) ? saved.customTopics.slice(0, 12) : [];
    }
  } catch (_) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function render() {
    const total = Object.values(state.counts).reduce((sum, n) => sum + (Number(n) || 0), 0);
    if (totalBadge) {
      totalBadge.textContent = `${total} ${total === 1 ? 'vote' : 'votes'} recorded`;
    }

    optionsWrap.querySelectorAll('.poll-option-btn').forEach((btn) => {
      const key = btn.dataset.pollOption;
      const count = Number(state.counts[key]) || 0;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      const isSelected = state.userVote === key;

      btn.classList.toggle('selected', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));

      const fill = btn.querySelector('.poll-bar-fill');
      const pctEl = btn.querySelector('.poll-pct');
      if (fill) fill.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${pct}%`;
    });

    if (statusText) {
      statusText.textContent = state.userVote
        ? `Voted for ${LABELS[state.userVote]}. Click another option to switch anytime.`
        : 'Select an option to cast your founding vote.';
    }

    if (customChips) {
      customChips.innerHTML = '';
      state.customTopics.forEach((topic) => {
        const chip = document.createElement('span');
        chip.className = 'poll-topic-chip';
        chip.textContent = `+ ${topic}`;
        customChips.appendChild(chip);
      });
    }
  }

  optionsWrap.querySelectorAll('.poll-option-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.pollOption;
      if (!LABELS[key]) return;
      sfx.click();

      if (state.userVote && state.counts[state.userVote] > 0) {
        state.counts[state.userVote] -= 1;
      }
      state.counts[key] = (Number(state.counts[key]) || 0) + 1;
      state.userVote = key;

      saveState();
      render();
      showToast(`Vote recorded for ${LABELS[key]}!`);
    });
  });

  if (customForm && customInput) {
    customForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const topic = customInput.value.trim().replace(/\s+/g, ' ');
      if (!topic) return;

      sfx.click();
      const exists = state.customTopics.some((item) => item.toLowerCase() === topic.toLowerCase());
      if (!exists) {
        state.customTopics = [topic, ...state.customTopics].slice(0, 12);
        saveState();
      }
      customInput.value = '';
      render();
      showToast(`Topic requested: "${topic}"`);
    });
  }

  render();
}

// --- 7. Header Scroll, Scroll-Spy & Mobile Drawer ---
function initNavigation() {
  const header = document.getElementById('site-header');
  const helpBtn = document.getElementById('floating-help-btn');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');

  const onScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }
    if (helpBtn) {
      helpBtn.classList.toggle('visible', window.scrollY > 180 || document.body.dataset.page !== 'home');
    }
    const isSubpage = document.body.dataset.page && document.body.dataset.page !== 'home';
    document.body.classList.toggle('scrolled-deep', isSubpage || window.scrollY > window.innerHeight * 0.42);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      drawer.setAttribute('aria-hidden', String(!isOpen));
      sfx.click();
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Highlight active page in desktop & mobile navigation
  const currentPage = document.body.dataset.page || 'home';
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.section === currentPage);
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.section === currentPage);
  });
}

// --- 8. Scroll Reveal & Misc Actions ---
function initRevealAndActions() {
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  const audioBtn = document.getElementById('audio-toggle-btn');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      const enabled = sfx.toggle();
      audioBtn.classList.toggle('active', enabled);
      showToast(enabled ? 'UI Sound Effects enabled' : 'UI Sound Effects muted');
    });
  }

  const copyBtn = document.getElementById('copy-invite-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      sfx.click();
      try {
        await navigator.clipboard.writeText(LINKS.whatsapp);
        showToast('WhatsApp invite link copied!');
      } catch (_) {
        showToast(LINKS.whatsapp);
      }
    });
  }
}

// --- 9. Sunlit Studio Video Backdrop & Parallax ---
function initVideoBackdrop() {
  const video = document.getElementById('bg-video');
  if (!video) return;

  const tryPlay = () => {
    video.muted = true;
    video.play().catch(() => {});
  };
  tryPlay();

  const unlock = () => {
    if (video.paused) tryPlay();
    document.removeEventListener('pointerdown', unlock);
    document.removeEventListener('scroll', unlock);
  };
  document.addEventListener('pointerdown', unlock, { passive: true });
  document.addEventListener('scroll', unlock, { passive: true });

  window.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * -10;
    const ny = (e.clientY / window.innerHeight - 0.5) * -8;
    video.style.transform = `scale(1.04) translate(${nx.toFixed(1)}px, ${ny.toFixed(1)}px)`;
  }, { passive: true });
}

// --- 9b. Partner & Contact Form, Inquiry Tabs & Email Copy ---
function initPartnerContact() {
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const deckBtn = document.getElementById('request-deck-btn');
  const form = document.getElementById('partner-contact-form');
  const typeSelect = document.getElementById('contact-type');
  const messageInput = document.getElementById('contact-message');
  const nameInput = document.getElementById('contact-name');
  const replyInput = document.getElementById('contact-reply');
  const orgInput = document.getElementById('contact-org');
  const resultBox = document.getElementById('contact-form-result');
  const tabs = document.querySelectorAll('.inquiry-tab');

  const PLACEHOLDERS = {
    'Sponsorship & Partnerships': 'Tell us about your sponsorship goals, brand partnership, or HackSprint 2027 interest...',
    'Campus Chapter / Collaboration': 'Share your college name, club details, and how you want to collaborate...',
    'Speaker / Mentor': 'Share your domain, talk or workshop idea, and preferred timeline...',
    'General Query': 'Ask us anything about joining IMPULZE, starter projects, or upcoming events...'
  };

  function setInquiryCategory(category) {
    if (typeSelect) typeSelect.value = category;
    tabs.forEach((tab) => {
      const match = (tab.dataset.inquiryTab || '').trim() === category;
      tab.classList.toggle('active', match);
      tab.setAttribute('aria-selected', String(match));
    });
    if (messageInput && PLACEHOLDERS[category]) {
      messageInput.placeholder = PLACEHOLDERS[category];
    }
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      sfx.click();
      try {
        await navigator.clipboard.writeText(LINKS.email);
        showToast(`Email ${LINKS.email} copied!`);
      } catch (_) {
        showToast(LINKS.email);
      }
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      sfx.click();
      setInquiryCategory((tab.dataset.inquiryTab || '').trim());
    });
  });

  if (typeSelect) {
    typeSelect.addEventListener('change', () => {
      setInquiryCategory(typeSelect.value);
    });
  }

  if (deckBtn) {
    deckBtn.addEventListener('click', () => {
      sfx.click();
      setInquiryCategory('Sponsorship & Partnerships');
      if (messageInput && !messageInput.value.trim()) {
        messageInput.value = 'Hi IMPULZE team, please share your 2027 Season Sponsorship Deck (PDF) along with HackSprint 2027 partnership tiers.';
      }
      if (nameInput) {
        nameInput.focus();
      }
      showToast('Pre-filled sponsorship deck request — add your details & send!');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (nameInput ? nameInput.value : '').trim();
      const reply = (replyInput ? replyInput.value : '').trim();
      const org = (orgInput ? orgInput.value : '').trim();
      const type = typeSelect ? typeSelect.value : 'General Query';
      const msg = (messageInput ? messageInput.value : '').trim();
      if (!name || !reply || !msg) return;

      sfx.click();
      const subject = `[IMPULZE — ${type}] ${org ? `${org} — ` : ''}${name}`;
      const bodyLines = [
        `Inquiry Type: ${type}`,
        `Name: ${name}`,
        `Email / LinkedIn: ${reply}`,
        `Organisation / College: ${org || 'N/A'}`,
        '',
        'Message:',
        msg
      ];
      const formattedText = `Subject: ${subject}\n\n${bodyLines.join('\n')}`;
      const mailtoUrl = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      if (resultBox) {
        resultBox.innerHTML = '';
        const summary = document.createElement('div');
        summary.textContent = `Inquiry ready for ${LINKS.email} (${type}). We typically reply within 24–48 hours.`;

        const actions = document.createElement('div');
        actions.className = 'contact-result-actions';

        const mailLink = document.createElement('a');
        mailLink.href = mailtoUrl;
        mailLink.className = 'btn-primary-sm';
        mailLink.textContent = 'Open Email Draft';

        const copyDraftBtn = document.createElement('button');
        copyDraftBtn.type = 'button';
        copyDraftBtn.className = 'btn-ghost-sm';
        copyDraftBtn.textContent = 'Copy Inquiry Text';
        copyDraftBtn.addEventListener('click', async () => {
          sfx.click();
          try {
            await navigator.clipboard.writeText(formattedText);
            showToast('Formatted inquiry copied to clipboard!');
          } catch (_) {
            showToast(`Email ${LINKS.email}`);
          }
        });

        actions.appendChild(mailLink);
        actions.appendChild(copyDraftBtn);
        resultBox.appendChild(summary);
        resultBox.appendChild(actions);
        resultBox.classList.add('visible');
      }

      showToast(`Opening email draft to ${LINKS.email}...`);
      window.location.href = mailtoUrl;
    });
  }
}

// --- Initialize App ---
document.addEventListener('DOMContentLoaded', () => {
  const universe = typeof ImpulzeUniverse !== 'undefined'
    ? new ImpulzeUniverse('webgl-canvas-container')
    : null;
  window.impulzeUniverse = universe;

  initVideoBackdrop();
  initNavigation();
  initCoreHUD(universe);
  initTerminal(universe);
  initEventFilters();
  initEventPoll();
  initPartnerContact();
  initModals();
  initRevealAndActions();
});
