import {
  BOTANICAL_PALETTE,
  BOTANICAL_SVG_PATHS,
  type BotanicalKind,
  SECTION_PALETTES,
} from './BotanicalSvgPaths';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  targetSize: number;
  rotation: number;
  vr: number;
  alpha: number;
  life: number;
  maxLife: number;
  kind: BotanicalKind;
  color: string;
  centerColor: string;
  isBud?: boolean;
}

interface VineNode {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

interface ClickRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const MAX_PARTICLES = 90;
const MAX_VINE_NODES = 42;
const FLOWER_KINDS: BotanicalKind[] = ['five-petal', 'daisy', 'wildflower', 'abstract'];

export class FloralTrailEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private pathCache = new Map<BotanicalKind, Path2D[]>();
  private particles: Particle[] = [];
  private vineNodes: VineNode[] = [];
  private rings: ClickRing[] = [];
  private rafId: number | null = null;

  private lastSpawnX = 0;
  private lastSpawnY = 0;
  private lastMoveTime = performance.now();
  private hasTriggeredIdleBloom = false;
  private currentSection = 'hero';
  private restrained = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not initialize 2D context');
    this.ctx = context;

    (Object.keys(BOTANICAL_SVG_PATHS) as BotanicalKind[]).forEach((kind) => {
      const paths = BOTANICAL_SVG_PATHS[kind].map((d) => new Path2D(d));
      this.pathCache.set(kind, paths);
    });

    this.resize();
  }

  public resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  public setSectionContext(sectionId: string, restrained: boolean) {
    this.currentSection = sectionId || 'hero';
    this.restrained = restrained;
  }

  private pickColor(): string {
    const palette = SECTION_PALETTES[this.currentSection] || SECTION_PALETTES.hero;
    return palette[Math.floor(Math.random() * palette.length)];
  }

  public onPointerMove(x: number, y: number, speed: number) {
    this.lastMoveTime = performance.now();
    this.hasTriggeredIdleBloom = false;

    const dx = x - this.lastSpawnX;
    const dy = y - this.lastSpawnY;
    const dist = Math.hypot(dx, dy);

    // Botanical Vine Mode when moving slowly
    if (speed > 0.6 && speed < 6.5 && !this.restrained) {
      const lastNode = this.vineNodes[this.vineNodes.length - 1];
      if (!lastNode || Math.hypot(x - lastNode.x, y - lastNode.y) > 10) {
        this.vineNodes.push({ x, y, life: 0, maxLife: 95 });
        if (this.vineNodes.length > MAX_VINE_NODES) {
          this.vineNodes.shift();
        }
        // Grow a small leaf along the vine occasionally
        if (Math.random() < 0.35) {
          this.spawnParticle(x, y, 'leaf', speed * 0.15, 0.55);
        }
      }
    }

    const minSpacing = this.restrained ? 48 : speed > 18 ? 22 : 30;
    if (dist < minSpacing) return;

    this.lastSpawnX = x;
    this.lastSpawnY = y;

    const r = Math.random();
    const kind: BotanicalKind =
      r < 0.45
        ? FLOWER_KINDS[Math.floor(Math.random() * FLOWER_KINDS.length)]
        : r < 0.78
          ? 'petal'
          : 'leaf';

    const scaleMult = this.restrained ? 0.65 : 1;
    this.spawnParticle(x, y, kind, speed, scaleMult);

    // Energetic petal dispersion on fast movement
    if (speed > 20 && !this.restrained && Math.random() < 0.55) {
      this.spawnParticle(
        x + (Math.random() - 0.5) * 16,
        y + (Math.random() - 0.5) * 16,
        'petal',
        speed * 1.1,
        0.75
      );
    }
  }

  public onClick(x: number, y: number) {
    this.rings.push({
      x,
      y,
      radius: 4,
      maxRadius: this.restrained ? 28 : 44,
      alpha: 0.55,
      color: this.pickColor(),
    });

    const count = this.restrained ? 4 : 7;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 1.2 + Math.random() * 1.8;
      this.pushParticle({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 0.35,
        size: 0.25,
        targetSize: 0.75 + Math.random() * 0.45,
        rotation: angle,
        vr: (Math.random() - 0.5) * 0.06,
        alpha: 0.92,
        life: 0,
        maxLife: 65 + Math.random() * 25,
        kind: i % 3 === 0 ? 'five-petal' : 'petal',
        color: this.pickColor(),
        centerColor: BOTANICAL_PALETTE.butter,
      });
    }
  }

  public triggerHoverBloom(x: number, y: number) {
    this.pushParticle({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.45,
      size: 0.15,
      targetSize: 1.05,
      rotation: Math.random() * Math.PI * 2,
      vr: 0.02,
      alpha: 0.88,
      life: 0,
      maxLife: 70,
      kind: 'five-petal',
      color: this.pickColor(),
      centerColor: BOTANICAL_PALETTE.butter,
      isBud: true,
    });
  }

  private spawnParticle(
    x: number,
    y: number,
    kind: BotanicalKind,
    speed: number,
    scaleMult: number
  ) {
    const angle = Math.random() * Math.PI * 2;
    const drift = Math.min(speed * 0.035, 1.4);
    const baseSize =
      kind === 'petal' || kind === 'leaf'
        ? 0.55 + Math.random() * 0.45
        : 0.65 + Math.random() * 0.55;

    this.pushParticle({
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      vx: Math.cos(angle) * drift + (Math.random() - 0.5) * 0.3,
      vy: Math.sin(angle) * drift - 0.28 - Math.random() * 0.25, // slight upward float
      size: 0.15,
      targetSize: baseSize * scaleMult,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.035,
      alpha: this.restrained ? 0.55 : 0.88,
      life: 0,
      maxLife: 75 + Math.random() * 35,
      kind,
      color: kind === 'leaf' ? BOTANICAL_PALETTE.botanicalGreen : this.pickColor(),
      centerColor: BOTANICAL_PALETTE.butter,
    });
  }

  private pushParticle(p: Particle) {
    if (this.particles.length >= MAX_PARTICLES) {
      this.particles.shift();
    }
    this.particles.push(p);
  }

  public start() {
    if (this.rafId !== null) return;
    const loop = (now: number) => {
      this.update(now);
      this.render();
      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  public stop() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  private update(now: number) {
    // Stationary Bloom Effect after 450ms pause
    if (
      !this.hasTriggeredIdleBloom &&
      !this.restrained &&
      now - this.lastMoveTime > 450 &&
      this.lastSpawnX > 0
    ) {
      this.hasTriggeredIdleBloom = true;
      this.pushParticle({
        x: this.lastSpawnX,
        y: this.lastSpawnY,
        vx: 0,
        vy: -0.22,
        size: 0.1,
        targetSize: 1.35,
        rotation: Math.random() * Math.PI,
        vr: 0.015,
        alpha: 0.92,
        life: 0,
        maxLife: 95,
        kind: Math.random() > 0.5 ? 'daisy' : 'five-petal',
        color: this.pickColor(),
        centerColor: BOTANICAL_PALETTE.butter,
        isBud: true,
      });
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += 1;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }

      const progress = p.life / p.maxLife;
      // Smooth bloom scale-in during first 22% of life, gentle shrink at end
      if (progress < 0.22) {
        const t = progress / 0.22;
        p.size = p.targetSize * (1 - Math.pow(1 - t, 3));
      } else if (progress > 0.7) {
        const t = (progress - 0.7) / 0.3;
        p.size = p.targetSize * (1 - t * 0.45);
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.rotation += p.vr;
    }

    for (let i = this.vineNodes.length - 1; i >= 0; i--) {
      this.vineNodes[i].life += 1;
      if (this.vineNodes[i].life >= this.vineNodes[i].maxLife) {
        this.vineNodes.splice(i, 1);
      }
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.radius += (r.maxRadius - r.radius) * 0.14;
      r.alpha *= 0.91;
      if (r.alpha < 0.02) {
        this.rings.splice(i, 1);
      }
    }
  }

  private render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Draw Botanical Vine curve
    if (this.vineNodes.length > 2) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 1; i < this.vineNodes.length - 1; i++) {
        const prev = this.vineNodes[i];
        const next = this.vineNodes[i + 1];
        const fade = 1 - prev.life / prev.maxLife;
        ctx.strokeStyle = `rgba(107, 158, 120, ${fade * 0.42})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        const mx = (prev.x + next.x) * 0.5;
        const my = (prev.y + next.y) * 0.5;
        ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Draw Click Rings
    for (const r of this.rings) {
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = r.alpha;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Draw Botanical Particles
    for (const p of this.particles) {
      const progress = p.life / p.maxLife;
      const fade = progress > 0.6 ? 1 - (progress - 0.6) / 0.4 : 1;
      const paths = this.pathCache.get(p.kind);
      if (!paths) continue;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(p.size, p.size);
      ctx.globalAlpha = p.alpha * fade;
      ctx.fillStyle = p.color;

      for (const path of paths) {
        ctx.fill(path);
      }

      // Add delicate botanical center on flowers
      if (p.kind !== 'petal' && p.kind !== 'leaf') {
        ctx.fillStyle = p.centerColor;
        ctx.beginPath();
        ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }
}
