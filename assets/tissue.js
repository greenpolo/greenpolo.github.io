/* The tissue behind the LangSlice page: one field of nuclei, fixed behind everything.
   (Until v6 this was the home page's ground, assets/ground.js. It now lives only on pages about
   brain imaging; every other page has the drawn cells of the new assets/ground.js.)

   What it is. One coronal section of the mouse brain at CCF AP 7.2 mm, zoomed in on the right
   hemisphere (the dorsal hippocampus, with the corpus callosum above it and the dorsal thalamus
   below) until nuclei fill the window. Small windows see less of it; nothing is ever shrunk.
   Every nucleus is a row of data/field.js: its position, depth in the mounted section, footprint
   and brightness come from a SimSlice nucleus catalog (github.com/greenpolo/SimSlice-python); its
   region is the Kim Unified atlas label (10 um, via BrainGlobe) of the voxel it sits in.

   How it is drawn. Nothing is a photograph and nothing is an image file: each nucleus is one soft
   ellipse, drawn by the GPU at whatever size the window needs. Nuclei away from the focal plane
   are drawn wider and fainter, which is where the haze comes from. All of that is drawn once into
   an off-screen buffer; a frame is that buffer plus the few nuclei that are currently active.

   What moves. A probe follows the pointer with a lag. The region under it, and more faintly the
   regions touching it, recruit their neurons in order of a fixed random excitability, most
   excitable first, inside a soft window around the probe: a c-Fos-like signal. It rises in under
   a second and takes a few seconds to fade. With no pointer (touch, or a resting mouse) the probe
   drifts slowly from region to neighbouring region at half strength. Regions are never outlined
   or named: a region shows only through which nuclei warm up together.

   Reduced motion: the field is drawn once and nothing moves. Hidden tab: nothing runs.
   One WebGL2 context, no libraries. Units: micrometres in the section plane, origin at the field's
   top-left corner. */
(function () {
  'use strict';

  var F = window.NB_FIELD, host = document.getElementById('tissue');
  if (!F || !host) return;
  var M = F.meta, canvas = host.querySelector('canvas'), root = document.documentElement;

  /* ------------------------------------------------------------------ look */
  var UM_PER_REM = 15;          // zoom: micrometres of tissue per rem of type (17 px rem -> 0.88 um / px)
  var FOCUS = [1000, 900];      // the point of the field the composition hangs from: the dentate gyrus
  var GROW = 1.18;              // nuclei are drawn this much larger than life
  var BLUR_UM = 18;             // extra radius of a nucleus at the far face of the section
  var SIGMA_UM = 150;           // radius of the window around the probe
  var RECRUIT = 0.7;            // share of a region's neurons that can be recruited at full activity
  var NEIGHBOUR = 0.36;         // activity of the regions touching the one under the probe
  var T_FOLLOW = 0.34, T_UP = 0.75, T_DOWN = 2.9, T_CENTRE = 0.5;   // seconds
  var IDLE_MS = 9000;           // a mouse at rest this long hands the probe to the drift
  var DRIFT_UM_S = 46, DRIFT_E = 0.5;
  var THEMES = {
    // faint ink on glass
    light: { ink: [0.165, 0.235, 0.43], gain: 0.27, fos: [0.06, 0.46, 0.26], fosGain: 1.0, add: 0 },
    // a dim fluorescence channel
    dark: { ink: [0.36, 0.47, 0.98], gain: 0.30, fos: [0.34, 0.95, 0.60], fosGain: 1.0, add: 1 }
  };

  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  function theme() { return THEMES[(root.getAttribute('data-theme') || (mqDark.matches ? 'dark' : 'light')) === 'dark' ? 'dark' : 'light']; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function ease(dt, tau) { return 1 - Math.exp(-dt / tau); }

  /* ------------------------------------------------------------------ data */
  function bytes(b64) { var s = atob(b64), n = s.length, a = new Uint8Array(n), i; for (i = 0; i < n; i++) a[i] = s.charCodeAt(i); return a; }
  var nuclei = bytes(F.nuclei), N = M.n;
  var map = new Uint8Array(M.mapW * M.mapH);
  (function () { var r = bytes(F.map), i, k = 0; for (i = 0; i < r.length; i += 2) { map.fill(r[i], k, k + r[i + 1]); k += r[i + 1]; } })();
  var R = M.regions + 1, adj = F.adj, poles = F.poles;
  function regionAt(xUm, yUm) {
    var cx = Math.floor(xUm / M.cellUm), cy = Math.floor(yUm / M.cellUm);
    return cx < 0 || cy < 0 || cx >= M.mapW || cy >= M.mapH ? 0 : map[cy * M.mapW + cx];
  }

  /* ------------------------------------------------------------------ where the field sits in the window */
  var view = { w: 0, h: 0, dpr: 1, s: 1, ox: 0, oy: 0 };
  function layout() {
    var w = host.clientWidth || window.innerWidth, h = host.clientHeight || window.innerHeight;
    var rem = parseFloat(getComputedStyle(root).fontSize) || 17;
    var s = Math.max(rem / UM_PER_REM, w / M.w, h / M.h);                 // never smaller than the window
    var t = clamp((w - 640) / 700, 0, 1), ax = 0.5 + 0.08 * t * t * (3 - 2 * t);
    view.w = w; view.h = h; view.s = s;
    view.ox = clamp(ax * w - FOCUS[0] * s, w - M.w * s, 0);              // crop, never shrink, never show an edge
    view.oy = clamp(0.45 * h - FOCUS[1] * s, h - M.h * s, 0);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    view.dpr = Math.min(dpr, Math.sqrt(7e6 / (w * h)));
    root.style.setProperty('--bar', (100 * s).toFixed(1) + 'px');          // the footer's scale bar: 100 um of this section
  }

  /* ------------------------------------------------------------------ WebGL */
  var VS = [
    'precision highp float;',
    'layout(location=0) in vec2 aCorner;',
    'layout(location=1) in vec2 aPos;',
    'layout(location=2) in vec4 aShape;',     // major, minor, angle, defocus
    'layout(location=3) in vec4 aAttr;',      // bright, rank, region, seed
    'uniform vec2 uView; uniform vec2 uOrigin; uniform float uScale; uniform vec2 uSpan; uniform float uPad;',
    'uniform float uGrow; uniform float uBlur; uniform float uPx;',
    '#ifdef FOS',
    'uniform sampler2D uState; uniform float uRecruit;',
    '#endif',
    'out vec2 vQ; out vec3 vAB; out float vAmp;',
    'void main() {',
    '  vec2 um = aPos * uSpan - uPad;',
    '  float amp = 1.0;',
    '#ifdef FOS',
    '  float rank = aAttr.y * 255.0 / 254.0;',
    '  vec4 st = texelFetch(uState, ivec2(int(aAttr.z * 255.0 + 0.5), 0), 0);',
    '  vec2 d = um - st.xy;',
    '  float w = st.z * exp(-dot(d, d) / (2.0 * st.w * st.w));',
    '  float act = smoothstep(rank, rank + 0.2, uRecruit * w) * (0.45 + 0.55 * w);',
    '  if (rank > 1.0 || act < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }',
    '  amp = act;',
    '#endif',
    '  float a = aShape.x * 12.75 * uGrow * uScale, b = aShape.y * 12.75 * uGrow * uScale;',   // semi-axes, css px
    '  float blur = pow(aShape.w, 1.25) * uBlur * uScale;',
    '  float A = a + blur, B = b + blur;',
    '  float soft = clamp((1.5 * blur + 0.75 * uPx + 0.2 * b) / B, 0.0, 1.0);',
    '  float reach = A * (1.0 + 0.6 * soft) + uPx;',
    '  vec2 off = aCorner * reach;',
    '  vec2 p = uOrigin + um * uScale + off;',
    '  gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);',
    '  float th = aShape.z * 3.14159265, c = cos(th), s = sin(th);',
    '  vQ = vec2(c * off.x + s * off.y, c * off.y - s * off.x);',
    '  vAB = vec3(A, B, soft);',
    '  float bright = pow(max(aAttr.x * 2.5, 0.05), 0.7);',
    '  vAmp = amp * min(bright * 0.62, 1.0) * (a * b) / (A * B);',
    '}'
  ].join('\n');
  var FS_COMMON = [
    'precision highp float;',
    'uniform vec3 uInk; uniform float uGain; uniform float uAdd; uniform float uPx; uniform vec2 uView;',
    'float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }',
    'vec4 lay(float a) {',
    '  vec3 c = uInk * a;',
    '  return vec4(c, mix(a, max(c.r, max(c.g, c.b)), uAdd));',
    '}'
  ].join('\n');
  var FS_NUC = [
    'in vec2 vQ; in vec3 vAB; in float vAmp; out vec4 o;',
    'float disc() { float r = length(vQ / vAB.xy), e = vAB.z; return vAmp * (1.0 - smoothstep(1.0 - e, 1.0 + 0.6 * e, r)); }'
  ].join('\n');
  var FS_BASE = 'precision highp float;\n' + FS_NUC + '\nvoid main() { o = vec4(disc()); }';
  var FS_FOS = FS_COMMON + '\n' + FS_NUC + '\nvoid main() { o = lay(disc() * uGain); }';
  var VS_FULL = 'void main() { vec2 p = vec2(float(gl_VertexID == 1) * 4.0 - 1.0, float(gl_VertexID == 2) * 4.0 - 1.0); gl_Position = vec4(p, 0.0, 1.0); }';
  var FS_COMP = FS_COMMON + '\n' + [
    'uniform sampler2D uBase; out vec4 o;',
    'void main() {',
    '  float a = texelFetch(uBase, ivec2(gl_FragCoord.xy), 0).r;',
    '  a = a / (1.0 + 0.55 * a) * 1.55;',                                  // dense layers stay soft, never a slab
    '  float n = (hash(gl_FragCoord.xy) - 0.5) / 255.0;',                   // 8-bit steps would band at this contrast
    '  o = lay(max(a * uGain + n, 0.0));',
    '}'
  ].join('\n');

  var gl = null, prog = {}, vao = null, fbo = null, baseTex = null, stateTex = null, floatTarget = false;
  var stateData = new Float32Array(256 * 4);

  function compile(vs, fs, defs) {
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, '#version 300 es\n' + (defs || '') + src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    var p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS), i, info;
    for (i = 0; i < n; i++) { info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
    return { p: p, u: u };
  }

  function initGL() {
    gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    if (!gl) return false;
    try {
      prog.base = compile(VS, FS_BASE);
      prog.fos = compile(VS, FS_FOS, '#define FOS\n');
      prog.comp = compile(VS_FULL, FS_COMP);
    } catch (e) { if (window.console) console.warn('ground: ' + e.message); gl = null; return false; }
    floatTarget = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    var quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, inst);
    gl.bufferData(gl.ARRAY_BUFFER, nuclei, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.UNSIGNED_SHORT, true, M.stride, 0); gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, M.stride, 4); gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, M.stride, 8); gl.vertexAttribDivisor(3, 1);
    gl.bindVertexArray(null);
    stateTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, stateTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 256, 1, 0, gl.RGBA, gl.FLOAT, stateData);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    baseTex = gl.createTexture(); fbo = gl.createFramebuffer();
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }

  function fieldUniforms(pr) {
    var u = pr.u, pad = M.pad;
    gl.uniform2f(u.uView, view.w, view.h);
    gl.uniform2f(u.uOrigin, view.ox, view.oy);
    gl.uniform1f(u.uScale, view.s);
    gl.uniform2f(u.uSpan, M.w + 2 * pad, M.h + 2 * pad);
    gl.uniform1f(u.uPad, pad);
    gl.uniform1f(u.uGrow, GROW); gl.uniform1f(u.uBlur, BLUR_UM); gl.uniform1f(u.uPx, 1 / view.dpr);
  }

  /* every nucleus, once, into the off-screen buffer */
  function drawBase() {
    var W = Math.max(1, Math.round(view.w * view.dpr)), H = Math.max(1, Math.round(view.h * view.dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.bindTexture(gl.TEXTURE_2D, baseTex);
    if (floatTarget) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, H, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, baseTex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && floatTarget) { floatTarget = false; return drawBase(); }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog.base.p); fieldUniforms(prog.base);
    gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  function drawFrame(active) {
    var th = theme(), u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog.comp.p); u = prog.comp.u;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, baseTex); gl.uniform1i(u.uBase, 0);
    gl.uniform3fv(u.uInk, th.ink); gl.uniform1f(u.uGain, th.gain); gl.uniform1f(u.uAdd, th.add);
    gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!active) return;
    gl.useProgram(prog.fos.p); u = prog.fos.u; fieldUniforms(prog.fos);
    gl.bindTexture(gl.TEXTURE_2D, stateTex);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 1, gl.RGBA, gl.FLOAT, stateData);
    gl.uniform1i(u.uState, 0); gl.uniform1f(u.uRecruit, RECRUIT);
    gl.uniform3fv(u.uInk, th.fos); gl.uniform1f(u.uGain, th.fosGain); gl.uniform1f(u.uAdd, th.add);
    gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N);
  }

  /* no WebGL2: the in-focus nuclei, once, on a 2-D canvas. Still, and still the same tissue. */
  function drawFlat() {
    var ctx = canvas.getContext('2d'); if (!ctx) return;
    var W = Math.round(view.w * view.dpr), H = Math.round(view.h * view.dpr), th = theme(), i, o, x, y, a, b, d;
    canvas.width = W; canvas.height = H;
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.fillStyle = 'rgb(' + th.ink.map(function (v) { return Math.round(v * 255); }).join(',') + ')';
    var sx = (M.w + 2 * M.pad) / 65535, sy = (M.h + 2 * M.pad) / 65535, k = 0.05 * GROW * view.s;
    for (i = 0; i < N; i++) {
      o = i * M.stride; d = nuclei[o + 7] / 255 / 0.3; if (d > 1) continue;
      x = view.ox + ((nuclei[o] | nuclei[o + 1] << 8) * sx - M.pad) * view.s; if (x < -9 || x > view.w + 9) continue;
      y = view.oy + ((nuclei[o + 2] | nuclei[o + 3] << 8) * sy - M.pad) * view.s; if (y < -9 || y > view.h + 9) continue;
      a = nuclei[o + 4] * k; b = nuclei[o + 5] * k;
      ctx.globalAlpha = th.gain * 0.42 * (1 - 0.8 * d);
      ctx.beginPath(); ctx.ellipse(x, y, a, b, nuclei[o + 6] / 255 * Math.PI, 0, 6.2832); ctx.fill();
    }
  }

  /* ------------------------------------------------------------------ activity */
  var act = new Float32Array(R), cx = new Float32Array(R), cy = new Float32Array(R), tgt = new Float32Array(R);
  var ptr = { x: 0, y: 0, on: false, t: -1e9 };            // the pointer, window px
  var probe = { x: 0, y: 0, e: 0, set: false };              // what the tissue responds to, field um
  var ghost = { x: 0, y: 0, tx: 0, ty: 0, wait: 0, on: false };
  var running = false, raf = 0, last = 0, ready = false, flat = false;

  function visible(xUm, yUm, inset) {
    var px = view.ox + xUm * view.s, py = view.oy + yUm * view.s;
    return px > view.w * inset && px < view.w * (1 - inset) && py > view.h * inset && py < view.h * (1 - inset);
  }
  function nextDrift() {
    var here = regionAt(ghost.x, ghost.y), opts = [], i, r, p;
    for (i = 0; i < (adj[here] || []).length; i++) { r = adj[here][i]; p = poles[r]; if (p[2] > 30 && visible(p[0], p[1], 0.08)) opts.push(r); }
    if (!opts.length) for (r = 1; r < R; r++) { p = poles[r]; if (p[2] > 30 && visible(p[0], p[1], 0.08)) opts.push(r); }
    if (!opts.length) { ghost.tx = ghost.x; ghost.ty = ghost.y; return; }
    p = poles[opts[Math.floor(Math.random() * opts.length)]];
    ghost.tx = p[0]; ghost.ty = p[1];
  }

  function step(now, dt) {
    var mode = ptr.on && now - ptr.t < IDLE_MS ? 1 : 2, tx, ty, te, r, i, k, here, nb, peak = 0;
    if (mode === 1) {
      ghost.on = false;
      tx = (ptr.x - view.ox) / view.s; ty = (ptr.y - view.oy) / view.s; te = 1;
    } else {
      if (!ghost.on) {                                       // take over from wherever the probe is
        ghost.on = true;
        if (probe.set) { ghost.x = probe.x; ghost.y = probe.y; }
        else { ghost.x = (view.w * 0.62 - view.ox) / view.s; ghost.y = (view.h * 0.45 - view.oy) / view.s; }
        ghost.wait = 0.6; ghost.tx = ghost.x; ghost.ty = ghost.y;
      }
      var dx = ghost.tx - ghost.x, dy = ghost.ty - ghost.y, dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 12) { ghost.wait -= dt; if (ghost.wait <= 0) { nextDrift(); ghost.wait = 2.5 + Math.random() * 3; } }
      else { k = Math.min(1, DRIFT_UM_S * dt / dist); ghost.x += dx * k; ghost.y += dy * k; }
      tx = ghost.x; ty = ghost.y; te = DRIFT_E;
    }
    if (!probe.set) { probe.x = tx; probe.y = ty; probe.set = true; }
    k = ease(dt, mode === 1 ? T_FOLLOW : 0.9);
    probe.x += (tx - probe.x) * k; probe.y += (ty - probe.y) * k;
    probe.e += (te - probe.e) * ease(dt, 1.2);

    here = regionAt(probe.x, probe.y);
    tgt.fill(0);
    if (here) { nb = adj[here]; for (i = 0; i < nb.length; i++) tgt[nb[i]] = NEIGHBOUR * probe.e; tgt[here] = probe.e; }
    var kc = ease(dt, T_CENTRE), ku = ease(dt, T_UP), kd = ease(dt, T_DOWN);
    for (r = 1; r < R; r++) {
      if (tgt[r] > 0) {
        if (act[r] < 0.02) { cx[r] = probe.x; cy[r] = probe.y; }           // a fresh region starts where the probe is
        else { cx[r] += (probe.x - cx[r]) * kc; cy[r] += (probe.y - cy[r]) * kc; }
      }
      act[r] += (tgt[r] - act[r]) * (tgt[r] > act[r] ? ku : kd);
      if (act[r] > peak) peak = act[r];
      i = r * 4; stateData[i] = cx[r]; stateData[i + 1] = cy[r]; stateData[i + 2] = act[r] < 0.004 ? 0 : act[r]; stateData[i + 3] = SIGMA_UM;
    }
    return peak;
  }

  function frame(now) {
    raf = 0; if (!running) return;
    raf = requestAnimationFrame(frame);
    if (ghost.on && now - last < 30) return;                 // the drift is slow: half the frames are enough
    var dt = Math.min(0.06, (now - last) / 1000); last = now;
    step(now, dt);
    drawFrame(true);
  }
  function start() {
    if (running || flat || !gl || !ready || mqReduce.matches || document.hidden) return;
    running = true; last = performance.now(); raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function still() { if (flat) drawFlat(); else if (gl) { drawBase(); drawFrame(!mqReduce.matches); } }

  /* ------------------------------------------------------------------ wiring */
  function onMove(e) {
    if (e.pointerType === 'touch') return;                   // touch scrolls; the drift carries on
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; ptr.t = performance.now();
    start();
  }
  function onLeave() { ptr.on = false; }
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onMove, { passive: true });
  root.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') onLeave(); });
  window.addEventListener('blur', onLeave);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  mqReduce.addEventListener('change', function () { if (mqReduce.matches) { stop(); act.fill(0); stateData.fill(0); if (ready) still(); } else start(); });
  function repaint() { if (!ready) return; if (flat) drawFlat(); else if (!running) drawFrame(!mqReduce.matches); }
  document.addEventListener('nb-theme', repaint);
  mqDark.addEventListener('change', repaint);
  var rz = 0, lastW = 0, lastH = 0;
  window.addEventListener('resize', function () {
    if (rz) cancelAnimationFrame(rz);
    rz = requestAnimationFrame(function () {
      rz = 0;
      var w = host.clientWidth, h = host.clientHeight;
      if (!ready || (w === lastW && h === lastH)) return;
      lastW = w; lastH = h; layout(); still();
    });
  });
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); });
  canvas.addEventListener('webglcontextrestored', function () { if (initGL()) { still(); start(); } });

  function boot() {
    layout(); lastW = host.clientWidth; lastH = host.clientHeight;
    if (!initGL()) { flat = true; host.classList.add('no-gl'); }
    ready = true; still();
    host.classList.add('is-ready');
    start();
  }
  // the type scale is fluid and web fonts do not change it, so the first layout is the final one
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  /* for the build's screenshots and for the curious: where the probe is, what is active */
  window.NB_TISSUE = {
    view: view, meta: M,
    state: function () { var on = [], r; for (r = 1; r < R; r++) if (act[r] > 0.02) on.push([r, +act[r].toFixed(2)]); return { probe: [probe.x, probe.y], region: regionAt(probe.x, probe.y), active: on, running: running, flat: flat }; },
    toWindow: function (xUm, yUm) { return [view.ox + xUm * view.s, view.oy + yUm * view.s]; }
  };
})();
