/**
 * 물감 바른 듯한 커서 효과 (레퍼런스 Lando Norris의 fluidCursor와 같은 구조)
 *
 * 1) 낮은 해상도(화면의 1/10) 격자에서 유체 속도장을 계산한다. (마우스가 지나가면 힘을 더한다)
 *    - 이류(advection) → 압력 투영(Jacobi 4회) → 속도 감쇠 0.96 (레퍼런스 옵션과 동일)
 * 2) 속도의 크기가 일정 값을 넘는 곳만 "채워진 등고선 띠" 패턴으로 칠한다. (WebGL 한 장짜리 셰이더)
 *
 * Example usage:
 * const paint = createFluidPaint({ canvas, patternUrl, tile: 1600, origin: -70 });
 * paint?.destroy();
 */

const OPTIONS = {
  resolution: 0.1, // 격자 해상도 (화면 크기 대비)
  dissipation: 0.975, // 프레임마다 속도가 줄어드는 비율 (레퍼런스 0.96보다 살짝 길게 남긴다)
  iterationsPoisson: 4, // 압력 계산 반복 횟수
  cursorRadius: 11, // 마우스 힘이 퍼지는 반경(격자 칸)
  force: 1.5, // 마우스 이동량 → 속도
  threshold: [0.1, 0.14], // 이 속도 크기부터 물감이 칠해진다 (경계의 부드러움)
  step: 1 / 60,
};

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uField;
uniform sampler2D uPattern;
uniform vec2 uRes;
uniform vec2 uTile;
uniform vec2 uOrigin;
uniform vec2 uThreshold;

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float len = texture2D(uField, px / uRes).r;
  float m = smoothstep(uThreshold.x, uThreshold.y, len);
  if (m <= 0.0) { gl_FragColor = vec4(0.0); return; }
  vec3 color = texture2D(uPattern, (px - uOrigin) / uTile).rgb;
  gl_FragColor = vec4(color * m, m);
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** 격자에서 (x, y) 위치의 값을 이중 선형 보간으로 읽는다. */
function sample(field, gw, gh, x, y) {
  const cx = Math.min(gw - 1.001, Math.max(0, x));
  const cy = Math.min(gh - 1.001, Math.max(0, y));
  const x0 = Math.floor(cx);
  const y0 = Math.floor(cy);
  const fx = cx - x0;
  const fy = cy - y0;
  const i = y0 * gw + x0;
  const top = field[i] * (1 - fx) + field[i + 1] * fx;
  const bottom = field[i + gw] * (1 - fx) + field[i + gw + 1] * fx;
  return top * (1 - fy) + bottom * fy;
}

export function createFluidPaint({ canvas, patternUrl, tile = 1600, origin = -70 }) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vertex || !fragment) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name) => gl.getUniformLocation(program, name);
  const fieldTexture = gl.createTexture();
  const patternTexture = gl.createTexture();

  // 격자 상태
  let gw = 0;
  let gh = 0;
  let u = new Float32Array(0);
  let v = new Float32Array(0);
  let u0 = new Float32Array(0);
  let v0 = new Float32Array(0);
  let pressure = new Float32Array(0);
  let pressure0 = new Float32Array(0);
  let divergence = new Float32Array(0);
  let fieldBytes = new Uint8Array(0);
  let dpr = 1;
  let cssWidth = 0;
  let cssHeight = 0;

  // 마우스 상태 (CSS 픽셀)
  const mouse = { x: 0, y: 0, lastX: 0, lastY: 0, hasMoved: false };
  let isPatternReady = false;
  let isActive = false;
  let rafId = 0;
  let lastTime = 0;
  let accumulator = 0;
  let isDestroyed = false;

  const resize = () => {
    cssWidth = window.innerWidth;
    cssHeight = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);

    gw = Math.max(32, Math.round(cssWidth * OPTIONS.resolution));
    gh = Math.max(20, Math.round(cssHeight * OPTIONS.resolution));
    const size = gw * gh;
    u = new Float32Array(size);
    v = new Float32Array(size);
    u0 = new Float32Array(size);
    v0 = new Float32Array(size);
    pressure = new Float32Array(size);
    pressure0 = new Float32Array(size);
    divergence = new Float32Array(size);
    fieldBytes = new Uint8Array(size);
  };

  const addForce = (cx, cy, fx, fy) => {
    const radius = OPTIONS.cursorRadius;
    const x0 = Math.max(0, Math.floor(cx - radius));
    const x1 = Math.min(gw - 1, Math.ceil(cx + radius));
    const y0 = Math.max(0, Math.floor(cy - radius));
    const y1 = Math.min(gh - 1, Math.ceil(cy + radius));
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        const dx = x - cx;
        const dy = y - cy;
        const weight = 1 - (dx * dx + dy * dy) / (radius * radius);
        if (weight > 0) {
          u[y * gw + x] += fx * weight;
          v[y * gw + x] += fy * weight;
        }
      }
    }
  };

  /** 속도를 따라 이전 값을 끌어오고(이류), 감쇠시킨다. */
  const advect = () => {
    for (let y = 0; y < gh; y += 1) {
      for (let x = 0; x < gw; x += 1) {
        const i = y * gw + x;
        const px = x - u[i];
        const py = y - v[i];
        u0[i] = sample(u, gw, gh, px, py) * OPTIONS.dissipation;
        v0[i] = sample(v, gw, gh, px, py) * OPTIONS.dissipation;
      }
    }
    [u, u0] = [u0, u];
    [v, v0] = [v0, v];
  };

  /** 압력으로 발산을 없애 소용돌이 모양을 유지한다. */
  const project = () => {
    for (let y = 1; y < gh - 1; y += 1) {
      for (let x = 1; x < gw - 1; x += 1) {
        const i = y * gw + x;
        divergence[i] = -0.5 * (u[i + 1] - u[i - 1] + v[i + gw] - v[i - gw]);
      }
    }
    for (let k = 0; k < OPTIONS.iterationsPoisson; k += 1) {
      for (let y = 1; y < gh - 1; y += 1) {
        for (let x = 1; x < gw - 1; x += 1) {
          const i = y * gw + x;
          pressure0[i] = (divergence[i] + pressure[i - 1] + pressure[i + 1] + pressure[i - gw] + pressure[i + gw]) / 4;
        }
      }
      [pressure, pressure0] = [pressure0, pressure];
    }
    for (let y = 1; y < gh - 1; y += 1) {
      for (let x = 1; x < gw - 1; x += 1) {
        const i = y * gw + x;
        u[i] -= 0.5 * (pressure[i + 1] - pressure[i - 1]);
        v[i] -= 0.5 * (pressure[i + gw] - pressure[i - gw]);
      }
    }
  };

  const simulate = () => {
    if (mouse.hasMoved) {
      const cellW = cssWidth / gw;
      const cellH = cssHeight / gh;
      const fx = ((mouse.x - mouse.lastX) / cellW) * OPTIONS.force;
      const fy = ((mouse.y - mouse.lastY) / cellH) * OPTIONS.force;
      if (fx !== 0 || fy !== 0) addForce(mouse.x / cellW, mouse.y / cellH, fx, fy);
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
    }
    advect();
    project();
  };

  let wasPainting = false;
  const render = () => {
    let max = 0;
    for (let i = 0; i < fieldBytes.length; i += 1) {
      const len = Math.min(1, Math.hypot(u[i], v[i]) * 0.25);
      fieldBytes[i] = Math.round(len * 255);
      if (len > max) max = len;
    }
    const isPainting = max > OPTIONS.threshold[0];
    // 아무것도 칠해지지 않는 상태가 이어지면 그리지 않는다.
    if (!isPainting && !wasPainting) return;
    wasPainting = isPainting;

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gw, gh, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, fieldBytes);
    gl.uniform1i(uniform('uField'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, patternTexture);
    gl.uniform1i(uniform('uPattern'), 1);
    gl.uniform2f(uniform('uRes'), canvas.width, canvas.height);
    const tileSize = window.innerWidth <= 760 ? 1000 : tile;
    gl.uniform2f(uniform('uTile'), tileSize * dpr, tileSize * 0.625 * dpr);
    gl.uniform2f(uniform('uOrigin'), origin * dpr, origin * dpr);
    gl.uniform2f(uniform('uThreshold'), OPTIONS.threshold[0], OPTIONS.threshold[1]);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const frame = (time) => {
    rafId = requestAnimationFrame(frame);
    // 히어로가 화면에서 벗어나면 계산하지 않는다.
    if (!isActive || !isPatternReady) {
      lastTime = time;
      return;
    }
    accumulator += Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;
    let steps = 0;
    while (accumulator >= OPTIONS.step && steps < 3) {
      simulate();
      accumulator -= OPTIONS.step;
      steps += 1;
    }
    if (steps > 0) render();
  };

  const onMove = (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    if (!mouse.hasMoved) {
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
      mouse.hasMoved = true;
    }
  };
  const onScroll = () => {
    isActive = window.scrollY < window.innerHeight * 1.4;
  };

  // 패턴 텍스처 (2의 거듭제곱 크기 PNG, 반복 + 선형 보간)
  const image = new Image();
  image.onload = () => {
    if (isDestroyed) return;
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, patternTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    isPatternReady = true;
  };
  image.src = patternUrl;

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  resize();
  onScroll();
  window.addEventListener('pointermove', onMove);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize);
  rafId = requestAnimationFrame(frame);

  return {
    destroy() {
      isDestroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    },
  };
}
