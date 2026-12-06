import { useEffect, useRef } from 'react';
import { Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import { Project } from '../data/siteContent';

export interface TrackMetrics {
  width: number;
  height: number;
  isDesktop: boolean;
  isTablet: boolean;
  warpA: number;
  warpB: number;
  cardHalfSpan: number;
  halfHeightNdc: number;
  centerYNdc: number;
  pinchStart: number;
  pinchEnd: number;
  minYScale: number;
  blurStart: number;
  mobileFactor: number;
  cardAspect: number;
  cornerRadius: number;
}

export function wrapIndex(i: number, len: number): number {
  return ((i % len) + len) % len;
}

export function shortestDelta(from: number, to: number, len: number): number {
  let d = (to - from) % len;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Computes responsive geometry constants shared by both the WebGL vertex shader
 * and screen-space pointer hit-testing.
 */
export function computeTrackMetrics(width: number, height: number): TrackMetrics {
  const safeW = Math.max(320, width);
  const safeH = Math.max(360, height);
  const isDesktop = safeW >= 1024;
  const isTablet = safeW >= 768 && safeW < 1024;

  // Horizontal ribbon warp: screenX = warpA * tanh(warpB * ribbonX)
  // Desktop: centre card ~44.8% viewport width, thin ~9px gap, 1.5-2 side cards visible
  // Tablet: centre card ~68% viewport width + side slivers
  // Mobile: centre card ~79% viewport width + crisp side slivers
  const warpA = isDesktop ? 1.07 : isTablet ? 1.62 : 1.92;
  const warpB = isDesktop ? 0.92 : isTablet ? 0.92 : 0.9;
  const cardHalfSpan = isDesktop ? 0.492 : isTablet ? 0.488 : 0.486;

  // Compute exact centre card pixel width from warpX(cardHalfSpan)
  const centerHalfWidthNdc = warpA * Math.tanh(warpB * cardHalfSpan);
  const centerCardWidthPx = centerHalfWidthNdc * safeW;

  // Keep generous breathing room below top counter pill and above bottom title block
  const topReserve = isDesktop ? 114 : isTablet ? 116 : 112;
  const bottomReserve = isDesktop ? 156 : isTablet ? 160 : 166;
  const availH = Math.max(200, safeH - topReserve - bottomReserve);

  // Nearly as tall as the hero area while respecting clean editorial proportions
  const maxHeightRatio = isDesktop ? 0.84 : isTablet ? 0.82 : 0.96;
  const availFill = isDesktop ? 0.94 : isTablet ? 0.82 : 0.76;
  const cardHeightPx = Math.max(
    200,
    Math.min(availH * availFill, centerCardWidthPx * maxHeightRatio)
  );

  const halfHeightNdc = cardHeightPx / safeH;
  const centerYPx = topReserve + availH * 0.5;
  const centerYNdc = 1 - (2 * centerYPx) / safeH;

  // Hourglass / bow-tie Y pinch envelope
  // Desktop: centre card stays completely flat & undistorted up to its edge (~0.44),
  // then side cards sweep smoothly inward along a concave S-curve to ~24% height at screen edges
  // Tablet / Mobile: lighter pinch so the wide centre card dominates cleanly
  const pinchStart = isDesktop ? 0.435 : isTablet ? 0.64 : 0.75;
  const pinchEnd = isDesktop ? 0.985 : isTablet ? 1.04 : 1.06;
  const minYScale = isDesktop ? 0.24 : isTablet ? 0.58 : 0.74;
  const blurStart = isDesktop ? 0.455 : isTablet ? 0.68 : 0.78;
  const mobileFactor = isDesktop ? 0 : isTablet ? 0.45 : 0.85;

  const cardAspect = Math.max(0.6, centerCardWidthPx / cardHeightPx);
  const cornerRadius = isDesktop ? 0.009 : 0.012;

  return {
    width: safeW,
    height: safeH,
    isDesktop,
    isTablet,
    warpA,
    warpB,
    cardHalfSpan,
    halfHeightNdc,
    centerYNdc,
    pinchStart,
    pinchEnd,
    minYScale,
    blurStart,
    mobileFactor,
    cardAspect,
    cornerRadius,
  };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function warpRibbonX(ribbonX: number, m: TrackMetrics): number {
  return m.warpA * Math.tanh(m.warpB * ribbonX);
}

export function evalPinchScale(screenX: number, m: TrackMetrics): number {
  const pinchT = smoothstep(m.pinchStart, m.pinchEnd, Math.abs(screenX));
  return 1 + (m.minYScale - 1) * Math.pow(pinchT, 0.92);
}

/**
 * Exact screen-space hit-test matching the WebGL vertex shader projection.
 * Returns the index of the clicked project card, or -1 if empty background was clicked.
 */
export function hitTestTrackCard(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  renderPos: number,
  count: number,
  metrics: TrackMetrics
): number {
  if (rect.width <= 0 || rect.height <= 0) return -1;

  const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
  const ndcY = 1 - ((clientY - rect.top) / rect.height) * 2;

  // Check vertical hourglass envelope at this horizontal coordinate first
  const yScale = evalPinchScale(ndcX, metrics);
  const halfH = metrics.halfHeightNdc * yScale;
  if (Math.abs(ndcY - metrics.centerYNdc) > halfH) {
    return -1;
  }

  const centerFloat = wrapIndex(renderPos, count);
  let bestIdx = -1;
  let bestAbsRel = Infinity;

  for (let i = 0; i < count; i++) {
    const rel = shortestDelta(centerFloat, i, count);
    const absRel = Math.abs(rel);
    if (absRel > 2.65) continue;

    const leftX = warpRibbonX(rel - metrics.cardHalfSpan, metrics);
    const rightX = warpRibbonX(rel + metrics.cardHalfSpan, metrics);
    if (ndcX >= leftX && ndcX <= rightX && absRel < bestAbsRel) {
      bestAbsRel = absRel;
      bestIdx = i;
    }
  }

  return bestIdx;
}

const VERTEX_SHADER = /* glsl */ `
precision highp float;

attribute vec3 position;
attribute vec2 uv;

uniform float uRel;
uniform float uCardHalfSpan;
uniform float uWarpA;
uniform float uWarpB;
uniform float uHalfHeight;
uniform float uCenterY;
uniform float uPinchStart;
uniform float uPinchEnd;
uniform float uMinYScale;
uniform float uIntroOffsetX;
uniform float uIntroScale;

varying vec2 vUv;
varying float vScreenX;

float fastTanh(float x) {
  float cx = clamp(x, -10.0, 10.0);
  float e2x = exp(2.0 * cx);
  return (e2x - 1.0) / (e2x + 1.0);
}

void main() {
  vUv = uv;

  // Map local plane X (-0.5..0.5) into continuous ribbon coordinates
  float ribbonX = uRel + position.x * (uCardHalfSpan * 2.0) * uIntroScale + uIntroOffsetX;

  // Non-linear lens compression along X (flat near centre, compressed at wings)
  float screenX = uWarpA * fastTanh(uWarpB * ribbonX);

  // Continuous hourglass / bow-tie Y pinch driven strictly by screenX
  float pinchT = smoothstep(uPinchStart, uPinchEnd, abs(screenX));
  float yScale = mix(1.0, uMinYScale, pow(pinchT, 0.92));

  float screenY = uCenterY + (position.y * 2.0 * uHalfHeight * uIntroScale) * yScale;

  vScreenX = screenX;
  gl_Position = vec4(screenX, screenY, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D tMap;
uniform float uHasTexture;
uniform float uLoadAlpha;
uniform float uTexAspect;
uniform float uCardAspect;
uniform float uRel;
uniform float uVelocity;
uniform float uBlurStart;
uniform float uMobileFactor;
uniform float uCornerRadius;
uniform float uIntroAlpha;
uniform float uIsDark;

varying vec2 vUv;
varying float vScreenX;

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  // Crisp anti-aliased rounded rectangle mask in aspect-corrected card space
  vec2 halfBox = vec2(uCardAspect * 0.5, 0.5);
  vec2 localP = (vUv - 0.5) * vec2(uCardAspect, 1.0);
  float dist = sdRoundedBox(localP, halfBox, uCornerRadius);
  float mask = 1.0 - smoothstep(-0.0022, 0.0022, dist);
  if (mask <= 0.001) discard;

  // Subtle hairline frame stroke so white-on-white or dark-on-dark covers stay defined
  float stroke = smoothstep(-0.0055, -0.0015, dist) * mask;

  // Aspect-correct object-fit: cover UV calculation + small bleed zoom for inner parallax
  vec2 coverUv = vUv;
  if (uTexAspect > uCardAspect) {
    float scaleX = uCardAspect / uTexAspect;
    coverUv.x = (vUv.x - 0.5) * scaleX + 0.5;
  } else {
    float scaleY = uTexAspect / uCardAspect;
    coverUv.y = (vUv.y - 0.5) * scaleY + 0.5;
  }

  float parallaxZoom = 1.07;
  coverUv = (coverUv - 0.5) / parallaxZoom + 0.5;

  // Inner parallax: cover image slides subtly opposite to drag motion & displacement
  float parallaxShift = clamp(
    -uRel * 0.028 - uVelocity * 0.011,
    -0.032,
    0.032
  ) * (1.0 - uMobileFactor * 0.45);
  vec2 uv = coverUv + vec2(parallaxShift, 0.0);

  // Distance-from-centre & drag-velocity driven blur and chromatic aberration
  float absX = abs(vScreenX);
  float edgeT = smoothstep(uBlurStart, 0.98, absX);
  float speedT = clamp(abs(uVelocity) * 0.24, 0.0, 1.0);

  float blurRadius =
    edgeT * edgeT * 0.0145 * (1.0 - uMobileFactor * 0.48) +
    speedT * 0.0085 * (0.35 + 0.65 * edgeT);

  float chromaShift =
    edgeT * 0.0062 * (1.0 - uMobileFactor * 0.5) +
    speedT * 0.0058;

  vec3 placeholderCol = mix(vec3(0.935), vec3(0.115), uIsDark);
  vec3 texCol = placeholderCol;

  if (uHasTexture > 0.5) {
    if (blurRadius < 0.00035 && chromaShift < 0.00025) {
      // Settled centre card fast-path: razor sharp single sample
      texCol = texture2D(tMap, clamp(uv, 0.002, 0.998)).rgb;
    } else {
      // Multi-tap directional lens/motion blur + horizontal RGB chromatic aberration
      vec2 stepX = vec2(blurRadius * 1.45, 0.0);
      vec2 stepY = vec2(0.0, blurRadius * 0.65);
      vec2 ca = vec2(chromaShift, 0.0);

      vec3 acc = vec3(0.0);
      float weightSum = 0.0;

      for (int i = -3; i <= 3; i++) {
        float fi = float(i);
        float w = exp(-0.3 * fi * fi);
        vec2 offset = stepX * (fi / 3.0);

        float r = texture2D(tMap, clamp(uv + offset + ca, 0.002, 0.998)).r;
        float g = texture2D(tMap, clamp(uv + offset,      0.002, 0.998)).g;
        float b = texture2D(tMap, clamp(uv + offset - ca, 0.002, 0.998)).b;
        acc += vec3(r, g, b) * w;
        weightSum += w;
      }

      float wy = 0.42;
      vec3 up = texture2D(tMap, clamp(uv + stepY, 0.002, 0.998)).rgb;
      vec3 dn = texture2D(tMap, clamp(uv - stepY, 0.002, 0.998)).rgb;
      acc += (up + dn) * wy;
      weightSum += 2.0 * wy;

      texCol = acc / weightSum;
    }

    texCol = mix(placeholderCol, texCol, uLoadAlpha);
  }

  // Subtle darkening / receding depth on side cards away from centre
  float darkenFactor = mix(1.0, mix(0.76, 0.54, uIsDark), edgeT * edgeT);
  texCol *= darkenFactor;

  // Apply delicate architectural border hairline
  vec3 strokeCol = mix(vec3(0.0), vec3(1.0), uIsDark);
  texCol = mix(texCol, strokeCol, stroke * 0.14);

  // Soft outer fade right near viewport edges + first-load staggered fade
  float outerFade = 1.0 - smoothstep(0.84, 1.04, absX) * mix(0.28, 0.44, uIsDark);
  float alpha = mask * outerFade * uIntroAlpha;

  gl_FragColor = vec4(texCol, alpha);
}
`;

export interface WebGLTrackState {
  posRef: React.MutableRefObject<number>;
  velRef: React.MutableRefObject<number>;
  introStartRef: React.MutableRefObject<number>;
  metricsRef: React.MutableRefObject<TrackMetrics>;
  isDarkRef: React.MutableRefObject<boolean>;
}

interface WebGLPinchTrackProps {
  projects: Project[];
  state: WebGLTrackState;
  onWebGLUnavailable: () => void;
}

interface CardGPUEntry {
  mesh: Mesh;
  program: Program;
  texture: Texture;
  loaded: boolean;
  loadStarted: boolean;
  loadTime: number;
  image?: HTMLImageElement;
}

export function WebGLPinchTrack({
  projects,
  state,
  onWebGLUnavailable,
}: WebGLPinchTrackProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        depth: false,
        premultipliedAlpha: false,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch {
      onWebGLUnavailable();
      return;
    }

    const gl = renderer.gl;
    if (!gl) {
      onWebGLUnavailable();
      return;
    }

    const canvas = gl.canvas;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.pointerEvents = 'none';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    gl.clearColor(0, 0, 0, 0);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onWebGLUnavailable();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    // High-resolution subdivided plane so top/bottom hourglass curves are silky smooth
    const geometry = new Plane(gl, {
      width: 1,
      height: 1,
      widthSegments: 64,
      heightSegments: 16,
    });

    const scene = new Transform();
    const isWebGL2 = renderer.isWebgl2;
    const maxAniso = Math.min(4, renderer.parameters.maxAnisotropy || 1);

    const cards: CardGPUEntry[] = projects.map(() => {
      // 1x1 neutral pixel placeholder before lazy texture completes
      const texture = new Texture(gl, {
        image: new Uint8Array([128, 128, 128, 255]),
        width: 1,
        height: 1,
        generateMipmaps: false,
        minFilter: gl.LINEAR,
        magFilter: gl.LINEAR,
        wrapS: gl.CLAMP_TO_EDGE,
        wrapT: gl.CLAMP_TO_EDGE,
        flipY: true,
      });

      const program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        cullFace: false,
        uniforms: {
          tMap: { value: texture },
          uHasTexture: { value: 0 },
          uLoadAlpha: { value: 0 },
          uTexAspect: { value: 1.5 },
          uCardAspect: { value: state.metricsRef.current.cardAspect },
          uRel: { value: 0 },
          uCardHalfSpan: { value: state.metricsRef.current.cardHalfSpan },
          uWarpA: { value: state.metricsRef.current.warpA },
          uWarpB: { value: state.metricsRef.current.warpB },
          uHalfHeight: { value: state.metricsRef.current.halfHeightNdc },
          uCenterY: { value: state.metricsRef.current.centerYNdc },
          uPinchStart: { value: state.metricsRef.current.pinchStart },
          uPinchEnd: { value: state.metricsRef.current.pinchEnd },
          uMinYScale: { value: state.metricsRef.current.minYScale },
          uBlurStart: { value: state.metricsRef.current.blurStart },
          uMobileFactor: { value: state.metricsRef.current.mobileFactor },
          uCornerRadius: { value: state.metricsRef.current.cornerRadius },
          uVelocity: { value: 0 },
          uIntroOffsetX: { value: 0 },
          uIntroScale: { value: 1 },
          uIntroAlpha: { value: 1 },
          uIsDark: { value: state.isDarkRef.current ? 1 : 0 },
        },
      });

      const mesh = new Mesh(gl, { geometry, program, frustumCulled: false });
      mesh.setParent(scene);

      return {
        mesh,
        program,
        texture,
        loaded: false,
        loadStarted: false,
        loadTime: 0,
      };
    });

    let disposed = false;

    const loadCardTexture = (index: number) => {
      const entry = cards[index];
      if (!entry || entry.loadStarted || disposed) return;
      entry.loadStarted = true;

      const img = new Image();
      img.decoding = 'async';
      img.crossOrigin = 'anonymous';
      entry.image = img;

      img.onload = () => {
        if (disposed) return;
        const tex = entry.texture;
        tex.image = img;
        tex.width = img.naturalWidth || img.width;
        tex.height = img.naturalHeight || img.height;
        // WebGL2 supports NPOT mipmaps natively; keep clean LINEAR on WebGL1
        tex.generateMipmaps = isWebGL2;
        tex.minFilter = isWebGL2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR;
        tex.magFilter = gl.LINEAR;
        tex.anisotropy = isWebGL2 ? maxAniso : 1;
        tex.needsUpdate = true;

        entry.program.uniforms.uTexAspect.value =
          tex.width > 0 && tex.height > 0 ? tex.width / tex.height : 1.5;
        entry.program.uniforms.uHasTexture.value = 1;
        entry.loaded = true;
        entry.loadTime = performance.now();
      };

      img.src = projects[index].coverImage;
    };

    // Eagerly load active card and immediate visible neighbours; lazy-load remaining
    const count = projects.length;
    if (count > 0) {
      loadCardTexture(0);
      if (count > 1) loadCardTexture(1);
      if (count > 2) loadCardTexture(count - 1);
    }

    const lazyTimers: number[] = [];
    for (let i = 2; i < count - 1; i++) {
      const timer = window.setTimeout(() => loadCardTexture(i), 260 + (i - 1) * 140);
      lazyTimers.push(timer);
    }

    // ResizeObserver avoids any layout reads inside requestAnimationFrame
    const applySize = (w: number, h: number) => {
      const safeW = Math.max(1, Math.round(w));
      const safeH = Math.max(1, Math.round(h));
      renderer.dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setSize(safeW, safeH);
      state.metricsRef.current = computeTrackMetrics(safeW, safeH);
    };

    const rect = container.getBoundingClientRect();
    applySize(rect.width || window.innerWidth, rect.height || window.innerHeight);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const cr = entry.contentRect;
        if (cr.width > 0 && cr.height > 0) {
          applySize(cr.width, cr.height);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let smoothedVel = 0;

    const renderFrame = (now: number) => {
      if (disposed) return;

      const m = state.metricsRef.current;
      const pos = state.posRef.current;
      const rawVel = state.velRef.current;
      smoothedVel += (rawVel - smoothedVel) * 0.22;
      if (Math.abs(smoothedVel) < 0.0005) smoothedVel = 0;

      const isDarkVal = state.isDarkRef.current ? 1 : 0;
      const introElapsed = now - state.introStartRef.current;
      const centerFloat = wrapIndex(pos, count);

      for (let i = 0; i < count; i++) {
        const card = cards[i];
        const rel = shortestDelta(centerFloat, i, count);
        const absRel = Math.abs(rel);

        // Hide cards completely outside visible warped viewport so infinite wrap is seamless
        const visible = absRel < 2.65;
        card.mesh.visible = visible;
        if (!visible) continue;

        // Trigger lazy texture load immediately if dragged near viewport
        if (!card.loadStarted && absRel < 2.35) {
          loadCardTexture(i);
        }

        // First-load staggered slide-in from left/right sides, then settle cleanly
        const staggerMs = Math.min(220, absRel * 85);
        const rawIntroT = Math.max(0, Math.min(1, (introElapsed - staggerMs) / 680));
        const introT = easeOutCubic(rawIntroT);
        const introOffsetX = (1 - introT) * (rel === 0 ? 0 : Math.sign(rel) * 0.52);
        const introScale = 0.95 + introT * 0.05;
        const introAlpha = Math.min(1, 0.15 + introT * 0.85);

        const loadAlpha = card.loaded
          ? Math.min(1, (now - card.loadTime) / 220)
          : 0;

        const u = card.program.uniforms;
        u.uRel.value = rel;
        u.uCardHalfSpan.value = m.cardHalfSpan;
        u.uWarpA.value = m.warpA;
        u.uWarpB.value = m.warpB;
        u.uHalfHeight.value = m.halfHeightNdc;
        u.uCenterY.value = m.centerYNdc;
        u.uPinchStart.value = m.pinchStart;
        u.uPinchEnd.value = m.pinchEnd;
        u.uMinYScale.value = m.minYScale;
        u.uBlurStart.value = m.blurStart;
        u.uMobileFactor.value = m.mobileFactor;
        u.uCardAspect.value = m.cardAspect;
        u.uCornerRadius.value = m.cornerRadius;
        u.uVelocity.value = smoothedVel;
        u.uIntroOffsetX.value = introOffsetX;
        u.uIntroScale.value = introScale;
        u.uIntroAlpha.value = introAlpha;
        u.uLoadAlpha.value = loadAlpha;
        u.uIsDark.value = isDarkVal;

        // Draw closer cards last (painter's order) just in case
        card.mesh.renderOrder = Math.round(100 - absRel * 20);
      }

      renderer.render({ scene });
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      lazyTimers.forEach((t) => window.clearTimeout(t));
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      cards.forEach((c) => {
        if (c.image) {
          c.image.onload = null;
        }
        if (c.texture.texture) {
          gl.deleteTexture(c.texture.texture);
        }
        c.program.remove();
      });
      geometry.remove();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
      const loseExt = gl.getExtension('WEBGL_lose_context');
      loseExt?.loseContext();
    };
  }, [projects, state, onWebGLUnavailable]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
