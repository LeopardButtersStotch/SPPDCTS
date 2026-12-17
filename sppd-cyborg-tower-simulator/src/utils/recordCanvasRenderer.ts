/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RenderGameState {
  CANVAS_WIDTH: number;
  CANVAS_HEIGHT: number;
  towers: any[];
  enemies: any[];
  particles: any[];
  baseHealth: number;
  maxBaseHealth: number;
  energy: number;
  maxEnergy: number;
  score: number;
  wave: number;
  sector: number;
  waveProgress: number;
  difficulty: string;
  difficultyConfig: {
    nameKey: string;
    badgeKey: string;
    color: string;
  };
  frameCount: number;
  isBossFight: boolean;
  bossMessage: string;
  showSectorSuccess: boolean;
  gameOver: boolean;
  recordDurationSec: number;
  perkPoints?: number;
}

const TOWER_BASE_SPEED = 10;
const TOWER_MAX_SPEED = 2;
const CANNON_COOLDOWN = 90;
const CANNON_SPLASH_RADIUS = 80;

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function renderGameToCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: RenderGameState
) {
  const scaleX = width / state.CANVAS_WIDTH;
  const scaleY = height / state.CANVAS_HEIGHT;

  // 1. Deep Cybernetic Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#060a12');
  bgGrad.addColorStop(0.5, '#0a101d');
  bgGrad.addColorStop(1, '#05070d');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Tactical Grid Lines
  ctx.strokeStyle = 'rgba(0, 242, 255, 0.05)';
  ctx.lineWidth = 1;
  const gridSize = 40 * scaleX;
  for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Base Core Generator on the Left
  const coreX = 30 * scaleX;
  const coreY = height / 2;
  const corePulse = Math.sin(state.frameCount * 0.05) * 5;

  // Core energy aura
  const coreGlow = ctx.createRadialGradient(coreX, coreY, 10, coreX, coreY, (70 + corePulse) * scaleX);
  coreGlow.addColorStop(0, 'rgba(0, 242, 255, 0.25)');
  coreGlow.addColorStop(0.7, 'rgba(0, 242, 255, 0.08)');
  coreGlow.addColorStop(1, 'rgba(0, 242, 255, 0)');
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(coreX, coreY, (70 + corePulse) * scaleX, 0, Math.PI * 2);
  ctx.fill();

  // Core base structure
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = state.difficultyConfig.color || '#00f2ff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(10 * scaleX, 40 * scaleY, 40 * scaleX, height - 80 * scaleY, 12);
  ctx.fill();
  ctx.stroke();

  // Core Energy rings
  for (let i = 0; i < 6; i++) {
    const ringY = (80 + i * 65) * scaleY;
    ctx.fillStyle = (i % 2 === 0) ? '#00f2ff' : state.difficultyConfig.color || '#00f2ff';
    ctx.globalAlpha = 0.4 + Math.sin(state.frameCount * 0.1 + i) * 0.3;
    ctx.fillRect(16 * scaleX, ringY, 28 * scaleX, 4 * scaleY);
    ctx.globalAlpha = 1;
  }

  // Placement demarcation line (45% of width)
  const boundaryX = state.CANVAS_WIDTH * 0.45 * scaleX;
  ctx.save();
  ctx.strokeStyle = 'rgba(0, 242, 255, 0.25)';
  ctx.setLineDash([8, 6]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(boundaryX, 0);
  ctx.lineTo(boundaryX, height);
  ctx.stroke();

  // Demarcation label
  ctx.font = `bold ${9 * scaleX}px monospace`;
  ctx.fillStyle = 'rgba(0, 242, 255, 0.4)';
  ctx.textAlign = 'right';
  ctx.fillText("DEFENSE PERIMETER // AUTHORIZED ZONE", boundaryX - 8, height - 15);
  ctx.restore();

  // 2. Weapons & Lasers (under towers and enemies)
  state.towers.forEach(t => {
    if (t.type === 'landmine') return;
    const target = state.enemies.find((e: any) => e.id === t.targetId);
    if (!target) return;

    const tx = t.x * scaleX;
    const ty = (t.y - 15) * scaleY;
    const isTargetWall = (target.isMegaBoss || target.type === 'megaboss') && target.megaBossPhase === 'wall';
    const ex = isTargetWall ? (target.x - 35) * scaleX : target.x * scaleX;
    const ey = isTargetWall ? Math.max(target.y - 170, Math.min(target.y + 170, t.y - 15)) * scaleY : target.y * scaleY;

    if (t.type === 'cannon') {
      if (t.fireCooldown > CANNON_COOLDOWN - 5) {
        // Cannon Shot trail
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4 * scaleX;
        ctx.setLineDash([12, 6]);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Cannon Splash Area
        ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(ex, ey, CANNON_SPLASH_RADIUS * scaleX, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (t.type === 'puncher') {
      // Hydraulic punch flash
      const dist = Math.sqrt(Math.pow(ex - tx, 2) + Math.pow(ey - ty, 2));
      if (dist < 80 * scaleX) {
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 6 * scaleX;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      // Cyborg Laser beam
      const intensity = (TOWER_BASE_SPEED - t.rampSpeed) / (TOWER_BASE_SPEED - TOWER_MAX_SPEED);
      const beamColor = intensity > 0.5 ? '#ff4757' : '#00f2ff';

      ctx.save();
      // Outer glow
      ctx.strokeStyle = beamColor;
      ctx.lineWidth = (2 + intensity * 6) * scaleX;
      ctx.shadowColor = beamColor;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Inner white beam
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = (1 + intensity * 2) * scaleX;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Laser impact burst
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex, ey, (3 + intensity * 4) * scaleX, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  // 3. Render Towers
  state.towers.forEach(t => {
    const x = t.x * scaleX;
    const y = t.y * scaleY;

    ctx.save();

    // Tower Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(x, y + 6 * scaleY, 18 * scaleX, 8 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stunned indicator
    if (t.stunnedUntil && t.stunnedUntil > state.frameCount) {
      ctx.fillStyle = '#eab308';
      ctx.font = `bold ${8 * scaleX}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText("⚡ STUNNED", x, y - 40 * scaleY);
    }

    if (t.type === 'cyborg') {
      // Cyborg Tower
      const w = 36 * scaleX;
      const h = 50 * scaleY;
      ctx.fillStyle = '#00f2ff';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h + 10 * scaleY, w, h, 4);
      ctx.fill();
      ctx.stroke();

      // Inner core
      ctx.fillStyle = '#0b0f19';
      ctx.beginPath();
      ctx.arc(x, y - h / 2 + 5 * scaleY, 10 * scaleX, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Core LED
      ctx.fillStyle = '#00f2ff';
      ctx.beginPath();
      ctx.arc(x, y - h / 2 + 5 * scaleY, 4 * scaleX, 0, Math.PI * 2);
      ctx.fill();

      // Ramp speed meter
      const rampPct = (t.rampSpeed / TOWER_BASE_SPEED);
      ctx.fillStyle = '#0b0f19';
      ctx.fillRect(x - w / 2 + 4, y - 10 * scaleY, w - 8, 3 * scaleY);
      ctx.fillStyle = '#00f2ff';
      ctx.fillRect(x - w / 2 + 4, y - 10 * scaleY, (w - 8) * rampPct, 3 * scaleY);
    } else if (t.type === 'puncher') {
      // Hydraulic Puncher
      const w = 40 * scaleX;
      const h = 54 * scaleY;
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h + 10 * scaleY, w, h, 6);
      ctx.fill();
      ctx.stroke();

      // Hydraulic center
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.roundRect(x - 12 * scaleX, y - h / 2 - 2 * scaleY, 24 * scaleX, 24 * scaleY, 4);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.font = `bold ${12 * scaleX}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText("🔨", x, y - h / 2 + 14 * scaleY);
    } else if (t.type === 'cannon') {
      // Heavy Cannon
      const w = 42 * scaleX;
      const h = 48 * scaleY;
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h + 10 * scaleY, w, h, 4);
      ctx.fill();
      ctx.stroke();

      // Crosshair
      ctx.fillStyle = '#f59e0b';
      ctx.font = `bold ${12 * scaleX}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText("🎯", x, y - h / 2 + 4 * scaleY);

      // Barrel
      ctx.fillStyle = '#0b0f19';
      ctx.fillRect(x - 12 * scaleX, y - 14 * scaleY, 24 * scaleX, 5 * scaleY);
      const coolPct = Math.max(0, 1 - t.fireCooldown / CANNON_COOLDOWN);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(x - 12 * scaleX, y - 14 * scaleY, 24 * scaleX * coolPct, 5 * scaleY);
    } else if (t.type === 'landmine') {
      // Landmine
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 14 * scaleX, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = `bold ${10 * scaleX}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText("💣", x, y + 3 * scaleY);

      // Flashing alert LED
      if (Math.floor(state.frameCount / 15) % 2 === 0) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(x + 6 * scaleX, y - 6 * scaleY, 3 * scaleX, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (t.type === 'megabarrier') {
      // Aegis Quantum Mega-Barrier (2500 HP)
      const w = 48 * scaleX;
      const h = 48 * scaleY;
      ctx.fillStyle = 'rgba(6, 182, 212, 0.35)';
      ctx.strokeStyle = '#00f2ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2 - 5 * scaleY, w, h, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${16 * scaleX}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText("🛡️", x, y - 8 * scaleY);

      ctx.fillStyle = '#00f2ff';
      ctx.font = `bold ${8 * scaleX}px sans-serif`;
      ctx.fillText("2.5K HP", x, y + 10 * scaleY);
    } else if (t.type === 'singularity') {
      // Gravitational Singularity (50 DWA)
      ctx.fillStyle = 'rgba(168, 85, 247, 0.3)';
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y - 8 * scaleY, 26 * scaleX, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Black Hole core
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(x, y - 8 * scaleY, 12 * scaleX, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#c084fc';
      ctx.font = `bold ${7 * scaleX}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText("50 DWA", x, y - 6 * scaleY);
    } else {
      // Forcefield generator
      ctx.fillStyle = 'rgba(0, 242, 255, 0.2)';
      ctx.strokeStyle = '#00f2ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y - 10 * scaleY, 28 * scaleX, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${14 * scaleX}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText("🛡️", x, y - 5 * scaleY);
    }

    // Health bar for tower
    if (t.type !== 'landmine') {
      const barW = 28 * scaleX;
      const barH = 3 * scaleY;
      const hpPct = Math.max(0, Math.min(1, t.health / t.maxHealth));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.fillRect(x - barW / 2, y + 8 * scaleY, barW, barH);
      ctx.fillStyle = hpPct > 0.5 ? '#10b981' : hpPct > 0.25 ? '#f59e0b' : '#ef4444';
      ctx.fillRect(x - barW / 2, y + 8 * scaleY, barW * hpPct, barH);
    }

    ctx.restore();
  });

  // 4. Render Enemies
  state.enemies.forEach(e => {
    if (e.isMegaBoss || e.type === 'megaboss') {
      const x = e.x * scaleX;
      const y = e.y * scaleY;
      ctx.save();

      if (e.megaBossPhase === 'wall') {
        const wallW = (e.wallWidth || 74) * scaleX;
        const wallH = (e.wallHeight || 380) * scaleY;
        const wx = x - wallW / 2;
        const wy = y - wallH / 2;

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(wx + 4 * scaleX, wy + 4 * scaleY, wallW, wallH);

        // Wall Body
        const wallGrad = ctx.createLinearGradient(wx, wy, wx + wallW, wy + wallH);
        wallGrad.addColorStop(0, '#0f172a');
        wallGrad.addColorStop(0.5, '#1e293b');
        wallGrad.addColorStop(1, '#090d16');
        ctx.fillStyle = wallGrad;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3 * scaleX;
        ctx.beginPath();
        ctx.roundRect(wx, wy, wallW, wallH, 8 * scaleX);
        ctx.fill();
        ctx.stroke();

        // Top & Bottom Hazard Stripes
        ctx.fillStyle = '#eab308';
        ctx.fillRect(wx + 2 * scaleX, wy + 2 * scaleY, wallW - 4 * scaleX, 12 * scaleY);
        ctx.fillRect(wx + 2 * scaleX, wy + wallH - 14 * scaleY, wallW - 4 * scaleX, 12 * scaleY);

        ctx.fillStyle = '#000000';
        ctx.font = `900 ${7 * scaleX}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText("MEGA WALL", x, wy + 10 * scaleY);
        ctx.fillText("DEFENSE CORE", x, wy + wallH - 5 * scaleY);

        // Central Power Core
        const coreR = 24 * scaleX;
        const coreGlow = ctx.createRadialGradient(x, y, 2 * scaleX, x, y, coreR);
        coreGlow.addColorStop(0, '#00f2ff');
        coreGlow.addColorStop(0.7, 'rgba(0, 242, 255, 0.3)');
        coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(x, y, coreR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00f2ff';
        ctx.lineWidth = 2 * scaleX;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${14 * scaleX}px sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText("⚡", x, y);

        // Integrated Wall HP Bar
        const barW = wallW * 0.85;
        const barH = 8 * scaleY;
        const hpPct = Math.max(0, Math.min(1, e.health / e.maxHealth));
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(x - barW / 2, wy + 40 * scaleY, barW, barH);
        const hpGrad = ctx.createLinearGradient(x - barW / 2, 0, x + barW / 2, 0);
        hpGrad.addColorStop(0, '#ef4444');
        hpGrad.addColorStop(0.5, '#f59e0b');
        hpGrad.addColorStop(1, '#10b981');
        ctx.fillStyle = hpGrad;
        ctx.fillRect(x - barW / 2, wy + 40 * scaleY, barW * hpPct, barH);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.strokeRect(x - barW / 2, wy + 40 * scaleY, barW, barH);

        // Text Labels
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${8 * scaleX}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(e.health).toLocaleString()} HP`, x, wy + 60 * scaleY);

        ctx.fillStyle = '#f59e0b';
        ctx.font = `bold ${8 * scaleX}px monospace`;
        ctx.fillText("[MEGA BOSS WALL]", x, wy - 8 * scaleY);
      } else {
        // Active Mega Titan
        const r = 40 * scaleX;
        ctx.fillStyle = 'rgba(239, 68, 68, 0.4)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4 * scaleX;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = `bold ${28 * scaleX}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("🤖", x, y);

        ctx.font = `bold ${16 * scaleX}px sans-serif`;
        ctx.fillText("👑", x, y - r - 6 * scaleY);

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${9 * scaleX}px sans-serif`;
        ctx.fillText("APOCALYPSE TITAN", x, y - r - 18 * scaleY);

        // HP bar
        const barW = 60 * scaleX;
        const barH = 5 * scaleY;
        const hpPct = Math.max(0, Math.min(1, e.health / e.maxHealth));
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(x - barW / 2, y + r + 5 * scaleY, barW, barH);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x - barW / 2, y + r + 5 * scaleY, barW * hpPct, barH);
      }

      ctx.restore();
      return;
    }

    const isBoss = e.id.toString().startsWith("boss-");
    const isLarge = e.type === 'boss' || e.type === 'manbearpig' || e.type === 'stan' || e.type === 'dragonslayer' || e.type === 'cyborgkenny' || e.type === 'masterninjew' || e.type === 'grandwizardcartman' || e.type === 'maozedong' || isBoss;
    const isCommunist = e.type === 'communist';
    const x = e.x * scaleX;
    const y = e.y * scaleY;
    const r = (isLarge ? 30 : isCommunist ? 18 : e.type === 'rat' ? 8 : 14) * scaleX;

    ctx.save();

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.8, r * 1.1, r * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Outer circle
    ctx.fillStyle = isLarge ? 'rgba(185, 28, 28, 0.3)' : isCommunist ? 'rgba(220, 38, 38, 0.35)' : 'rgba(239, 68, 68, 0.2)';
    ctx.strokeStyle = isLarge ? '#ef4444' : isCommunist ? '#eab308' : '#f87171';
    ctx.lineWidth = isLarge ? 3 : isCommunist ? 2.5 : 2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Enemy character graphic / icon
    ctx.font = `bold ${isLarge ? 22 * scaleX : isCommunist ? 15 * scaleX : 12 * scaleX}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (e.type === 'manbearpig') {
      ctx.fillText("🐗", x, y);
    } else if (e.type === 'dragonslayer') {
      ctx.fillText("⚔️", x, y);
    } else if (e.type === 'boss') {
      ctx.fillText("🏔️", x, y);
    } else if (e.type === 'stan') {
      ctx.fillText("🌙", x, y);
    } else if (e.type === 'cyborgkenny') {
      ctx.fillText("🤖", x, y);
    } else if (e.type === 'masterninjew') {
      ctx.fillText("✡️", x, y);
    } else if (e.type === 'grandwizardcartman') {
      ctx.fillText("👑", x, y);
    } else if (e.type === 'maozedong') {
      ctx.fillText("⭐", x, y);
    } else if (e.type === 'communist') {
      ctx.fillText("🚩", x, y);
    } else if (e.type === 'witchdoctor') {
      ctx.fillText("💀", x, y);
    } else if (e.type === 'towelie') {
      ctx.fillText("🧖", x, y);
    } else if (e.type === 'randy' || e.type === 'pocahontas_randy') {
      ctx.fillText("🎸", x, y);
    } else if (e.type === 'vacuum') {
      ctx.fillText("💿", x, y);
    } else if (e.type === 'cow') {
      ctx.fillText("🐂", x, y);
    } else if (e.type === 'dogpoo') {
      ctx.fillText("💩", x, y);
    } else if (e.type === 'gizmoike') {
      ctx.fillText("🤖", x, y);
    } else if (e.type === 'tank') {
      ctx.fillText("🛡️", x, y);
    } else if (e.type === 'ranged') {
      ctx.fillText("⚡", x, y);
    } else if (e.type.includes('dougie')) {
      ctx.fillText("🔧", x, y);
    } else {
      ctx.fillText("👾", x, y);
    }

    // Name tag for bosses & prominent units
    if (isLarge || isCommunist || e.type.includes('dougie')) {
      const name = e.type === 'manbearpig' ? "ManBearPig" :
                   e.type === 'dragonslayer' ? "Dragonslayer" :
                   e.type === 'boss' ? "Scuzzlebutt" :
                   e.type === 'stan' ? "Stan Moons" :
                   e.type === 'cyborgkenny' ? "Cyborg Kenny" :
                   e.type === 'masterninjew' ? "Master Ninjew" :
                   e.type === 'grandwizardcartman' ? "Wizard Cartman" :
                   e.type === 'maozedong' ? "Mao Zedong" :
                   e.type === 'communist' ? "Communist" :
                   e.type === 'prophet_dougie' ? "Prophet Dougie" :
                   e.type === 'powerfist_dougie' ? "Powerfist Dougie" :
                   e.type === 'barrel_dougie' ? "Barrel Dougie" :
                   e.type === 'dougie' ? "Dougie" : "Boss";
      ctx.font = `bold ${8 * scaleX}px sans-serif`;
      ctx.fillStyle = isCommunist ? '#facc15' : '#ffffff';
      ctx.fillText(name, x, y - r - 6 * scaleY);
    }

    // Damage Boost tag for Dougie
    if ((e.damageBoost || 0) > 0) {
      ctx.fillStyle = '#eab308';
      ctx.font = `bold ${8 * scaleX}px sans-serif`;
      ctx.fillText(`+${e.damageBoost}`, x + r + 8 * scaleX, y);
    }

    // Hostile Health Bar
    if (e.type !== 'rat') {
      const barW = (isLarge ? 48 : 22) * scaleX;
      const barH = (isLarge ? 4 : 2.5) * scaleY;
      const hpPct = Math.max(0, Math.min(1, e.health / e.maxHealth));
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.fillRect(x - barW / 2, y + r + 4 * scaleY, barW, barH);
      ctx.fillStyle = isLarge ? '#ef4444' : '#f87171';
      ctx.fillRect(x - barW / 2, y + r + 4 * scaleY, barW * hpPct, barH);
    }

    ctx.restore();
  });

  // 5. Particles and Explosions
  state.particles.forEach(p => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color || '#00f2ff';
    ctx.beginPath();
    ctx.arc(p.x * scaleX, p.y * scaleY, (2 + (1 - p.life) * 3) * scaleX, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // 6. Boss Alert Banner
  if (state.bossMessage && !state.showSectorSuccess) {
    ctx.save();
    const bannerW = 400 * scaleX;
    const bannerH = 40 * scaleY;
    const bx = (width - bannerW) / 2;
    const by = 50 * scaleY;

    ctx.fillStyle = 'rgba(220, 38, 38, 0.9)';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bannerW, bannerH, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `italic 900 ${16 * scaleX}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`⚠️ ${state.bossMessage.toUpperCase()}`, width / 2, by + bannerH / 2);
    ctx.restore();
  }

  // 7. Sector Success Banner
  if (state.showSectorSuccess) {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#00f2ff';
    ctx.font = `italic 900 ${32 * scaleX}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText("★ SECTOR CLEARED ★", width / 2, height / 2 - 20 * scaleY);

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${14 * scaleX}px sans-serif`;
    ctx.fillText("ADVANCED TACTICAL PROTOCOLS UNLOCKED", width / 2, height / 2 + 15 * scaleY);
    ctx.restore();
  }

  // 8. Tactical In-Video HUD (Top and Bottom)
  // Top HUD Bar
  ctx.save();
  ctx.fillStyle = 'rgba(6, 10, 19, 0.85)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(16 * scaleX, 10 * scaleY, width - 32 * scaleX, 32 * scaleY, 6);
  ctx.fill();
  ctx.stroke();

  // Sector & Wave info
  ctx.font = `bold ${11 * scaleX}px monospace`;
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`SECTOR 0${state.sector} // WAVE ${state.wave}`, 30 * scaleX, 26 * scaleY);

  // Difficulty Protocol Badge
  const diffColor = state.difficultyConfig.color || '#00f2ff';
  ctx.fillStyle = diffColor;
  ctx.font = `900 ${9 * scaleX}px sans-serif`;
  ctx.fillText(`[${state.difficulty.toUpperCase()}]`, 180 * scaleX, 26 * scaleY);

  // Score
  ctx.textAlign = 'center';
  ctx.font = `bold ${12 * scaleX}px monospace`;
  ctx.fillStyle = '#00f2ff';
  ctx.fillText(`SCORE: ${state.score.toLocaleString()}`, width / 2, 26 * scaleY);

  // Core Integrity & Energy
  ctx.textAlign = 'right';
  ctx.font = `bold ${10 * scaleX}px monospace`;
  ctx.fillStyle = state.baseHealth <= 3 ? '#ef4444' : '#00f2ff';
  ctx.fillText(`CORE: ${state.baseHealth}/${state.maxBaseHealth} HP`, width - 150 * scaleX, 26 * scaleY);

  ctx.fillStyle = '#eab308';
  ctx.fillText(`⚡ ENERGY: ${state.energy}/${state.maxEnergy}`, width - 30 * scaleX, 26 * scaleY);

  // Bottom Watermark
  ctx.textAlign = 'left';
  ctx.font = `${9 * scaleX}px monospace`;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.fillText("CYBORG SIMULATOR // COMBAT RECORDING // 60 FPS", 20 * scaleX, height - 12);

  // Recording Badge in Video (Top Right)
  const isRecBlink = Math.floor(state.frameCount / 25) % 2 === 0;
  ctx.fillStyle = isRecBlink ? '#ef4444' : '#b91c1c';
  ctx.beginPath();
  ctx.arc(width - 80 * scaleX, height - 15, 4 * scaleX, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${9 * scaleX}px monospace`;
  ctx.textAlign = 'left';
  ctx.fillText(`REC ${formatTime(state.recordDurationSec)}`, width - 70 * scaleX, height - 12);

  ctx.restore();

  // 9. Game Over Final Cinematic Overlay on Video
  if (state.gameOver) {
    ctx.save();
    ctx.fillStyle = 'rgba(5, 7, 13, 0.88)';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#ef4444';
    ctx.font = `italic 900 ${28 * scaleX}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText("SIMULATION TERMINATED", width / 2, height / 2 - 30 * scaleY);

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${14 * scaleX}px monospace`;
    ctx.fillText(`FINAL SCORE: ${state.score.toLocaleString()}  |  SECTOR: ${state.sector}  |  WAVE: ${state.wave}`, width / 2, height / 2 + 10 * scaleY);

    ctx.fillStyle = state.difficultyConfig.color;
    ctx.font = `900 ${11 * scaleX}px sans-serif`;
    ctx.fillText(`PROTOCOL: ${state.difficulty.toUpperCase()}`, width / 2, height / 2 + 40 * scaleY);

    ctx.restore();
  }
}
