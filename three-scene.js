/**
 * IMPULZE 3D Sunbeam Dust Motes (Three.js r128)
 * Renders atmospheric floating golden-amber, cream, and soft coral dust motes
 * synchronized with cursor parallax, scroll depth, and the IMPULZE logo slider.
 */

class ImpulzeUniverse {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = null;

    this.particles = null;
    this.particleDrifts = [];

    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;
    this.dragRotX = 0;
    this.dragRotY = 0;
    this.logoScrub = 0;
    this.scrollProgress = 0;

    this.isWarp = false;
    this.isExpanded = false;
    this.isWireframe = true;

    this.init();
  }

  init() {
    if (typeof THREE === 'undefined') {
      setTimeout(() => this.init(), 120);
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 1000);
    this.camera.position.set(0, 0, 28);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      return;
    }

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.clock = new THREE.Clock();

    this.createSunbeamMotes();
    this.bindEvents();
    this.animate();
  }

  createSunbeamMotes() {
    const count = 260;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const amber = new THREE.Color(0xf6b96b);
    const cream = new THREE.Color(0xf3ece0);
    const coral = new THREE.Color(0xff5353);

    this.particleDrifts = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 32;

      const pick = Math.random();
      const col = pick > 0.45 ? amber : (pick > 0.15 ? cream : coral);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      this.particleDrifts.push({
        vx: (Math.random() - 0.5) * 0.012,
        vy: 0.008 + Math.random() * 0.016,
        vz: 0.01 + Math.random() * 0.024
      });
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.22,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.particles = new THREE.Points(geo, mat);
    this.scene.add(this.particles);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.onResize());

    window.addEventListener('mousemove', (e) => {
      this.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      this.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener('scroll', () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      this.scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    }, { passive: true });
  }

  onResize() {
    if (!this.renderer || !this.camera) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  addDragRotation(deltaX, deltaY) {
    this.dragRotY += deltaX * 0.006;
    this.dragRotX += deltaY * 0.006;
  }

  setLogoScrub(t) {
    this.logoScrub = Math.max(0, Math.min(1, t));
  }

  toggleWarp(forceState) {
    this.isWarp = typeof forceState === 'boolean' ? forceState : !this.isWarp;
    return this.isWarp;
  }

  toggleExpand(forceState) {
    this.isExpanded = typeof forceState === 'boolean' ? forceState : !this.isExpanded;
    return this.isExpanded;
  }

  toggleWireframe(forceState) {
    this.isWireframe = typeof forceState === 'boolean' ? forceState : !this.isWireframe;
    return this.isWireframe;
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (!this.renderer || !this.scene || !this.camera) return;

    const elapsed = this.clock.getElapsedTime();

    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    this.camera.position.x = this.mouseX * 1.1 + (this.logoScrub - 0.5) * 1.6;
    this.camera.position.y = -this.mouseY * 0.9 - this.scrollProgress * 2.5;
    this.camera.position.z = 28;
    this.camera.lookAt(0, -this.scrollProgress * 1.8, 0);

    if (this.particles) {
      const posAttr = this.particles.geometry.attributes.position;
      const arr = posAttr.array;
      const warpFactor = this.isWarp ? 5.0 : 1.0 + this.logoScrub * 0.8;

      for (let i = 0; i < this.particleDrifts.length; i++) {
        const d = this.particleDrifts[i];
        arr[i * 3] += d.vx + Math.sin(elapsed * 0.6 + i) * 0.004;
        arr[i * 3 + 1] += d.vy;
        arr[i * 3 + 2] += d.vz * warpFactor;

        if (arr[i * 3 + 1] > 20 || arr[i * 3 + 2] > 18) {
          arr[i * 3] = (Math.random() - 0.5) * 60;
          arr[i * 3 + 1] = -20;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 32 - 6;
        }
      }
      posAttr.needsUpdate = true;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.ImpulzeUniverse = ImpulzeUniverse;
