"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const FLUID_CONFIG = {
  SIM_RESOLUTION: 128,
  DYE_RESOLUTION: 256,
  DENSITY_DISSIPATION: 0.965,
  VELOCITY_DISSIPATION: 0.975,
  PRESSURE_DISSIPATION: 0.8,
  PRESSURE_ITERATIONS: 16,
  CURL: 12,
  SPLAT_RADIUS: 0.0035,
  SPLAT_FORCE: 1800,
  DISTURB_POWER: 0.032,
};

const BASE_VERTEX_SHADER = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;

  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const CLEAR_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;

  void main () {
    gl_FragColor = value * texture2D(uTexture, vUv);
  }
`;

const SPLAT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = 0.6 * pow(2.0, -dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`;

const ADVECTION_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform float dt;
  uniform float dissipation;

  void main () {
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    gl_FragColor = dissipation * texture2D(uSource, coord);
  }
`;

const DIVERGENCE_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;

    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }

    float div = 0.25 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const CURL_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;

  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;

    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity += force * dt;
    velocity = min(max(velocity, -1000.0), 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const PRESSURE_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const DISPLAY_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uImage;
  uniform sampler2D uOutput;
  uniform sampler2D uVelocity;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;
  uniform float uFocalX;
  uniform float uDisturbPower;

  vec2 getCoverUv(vec2 uv, vec2 res, vec2 imgRes, float focalX) {
    float rs = res.x / max(res.y, 1.0);
    float ri = imgRes.x / max(imgRes.y, 1.0);
    vec2 coverUv = vec2(uv.x, 1.0 - uv.y);

    if (rs > ri) {
      float scale = rs / ri;
      coverUv.y = coverUv.y / scale + 0.5 * (1.0 - 1.0 / scale);
    } else {
      float scale = ri / rs;
      coverUv.x = coverUv.x / scale + focalX * (1.0 - 1.0 / scale);
    }
    return coverUv;
  }

  void main () {
    float offset = clamp(texture2D(uOutput, vUv).r, 0.0, 1.5);
    vec2 velocity = texture2D(uVelocity, vUv).xy + 0.001;

    vec2 imgUv = getCoverUv(vUv, uResolution, uImageResolution, uFocalX);
    vec2 dir = normalize(velocity);
    imgUv -= uDisturbPower * vec2(dir.x, -dir.y) * offset;
    imgUv = clamp(imgUv, vec2(0.001), vec2(0.999));

    vec3 bg = texture2D(uImage, imgUv).rgb;

    // Match CSS brightness-110 contrast-105
    bg *= 1.10;
    bg = (bg - 0.5) * 1.05 + 0.5;

    gl_FragColor = vec4(clamp(bg, 0.0, 1.0), 1.0);
  }
`;

export default function LiquidBackground({ imageSrc }) {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const params = {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      preserveDrawingBuffer: false,
    };

    let gl = canvas.getContext("webgl2", params);
    const isWebGL2 = Boolean(gl);
    if (!gl) {
      gl =
        canvas.getContext("webgl", params) ||
        canvas.getContext("experimental-webgl", params);
    }
    if (!gl) return;

    let halfFloatTexType;
    let supportLinearFiltering;

    if (isWebGL2) {
      gl.getExtension("EXT_color_buffer_float");
      supportLinearFiltering = gl.getExtension("OES_texture_float_linear");
      halfFloatTexType = gl.HALF_FLOAT;
    } else {
      const halfFloat = gl.getExtension("OES_texture_half_float");
      supportLinearFiltering = gl.getExtension("OES_texture_half_float_linear");
      halfFloatTexType = halfFloat ? halfFloat.HALF_FLOAT_OES : gl.UNSIGNED_BYTE;
    }

    const rgbaFormat = isWebGL2
      ? { internalFormat: gl.RGBA16F, format: gl.RGBA }
      : { internalFormat: gl.RGBA, format: gl.RGBA };
    const rgFormat = isWebGL2
      ? { internalFormat: gl.RG16F, format: gl.RG }
      : { internalFormat: gl.RGBA, format: gl.RGBA };
    const rFormat = isWebGL2
      ? { internalFormat: gl.R16F, format: gl.RED }
      : { internalFormat: gl.RGBA, format: gl.RGBA };

    const filtering = supportLinearFiltering ? gl.LINEAR : gl.NEAREST;

    function compileShader(type, source) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    function createProgram(vertexSource, fragmentSource) {
      const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
      const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
      if (!vs || !fs) return null;

      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

      const uniforms = {};
      const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < uniformCount; i++) {
        const name = gl.getActiveUniform(program, i).name;
        uniforms[name] = gl.getUniformLocation(program, name);
      }

      return {
        program,
        uniforms,
        bind() {
          gl.useProgram(program);
        },
      };
    }

    const clearProgram = createProgram(BASE_VERTEX_SHADER, CLEAR_SHADER);
    const splatProgram = createProgram(BASE_VERTEX_SHADER, SPLAT_SHADER);
    const advectionProgram = createProgram(BASE_VERTEX_SHADER, ADVECTION_SHADER);
    const divergenceProgram = createProgram(BASE_VERTEX_SHADER, DIVERGENCE_SHADER);
    const curlProgram = createProgram(BASE_VERTEX_SHADER, CURL_SHADER);
    const vorticityProgram = createProgram(BASE_VERTEX_SHADER, VORTICITY_SHADER);
    const pressureProgram = createProgram(BASE_VERTEX_SHADER, PRESSURE_SHADER);
    const gradientSubtractProgram = createProgram(
      BASE_VERTEX_SHADER,
      GRADIENT_SUBTRACT_SHADER
    );
    const displayProgram = createProgram(BASE_VERTEX_SHADER, DISPLAY_SHADER);

    if (
      !clearProgram ||
      !splatProgram ||
      !advectionProgram ||
      !divergenceProgram ||
      !curlProgram ||
      !vorticityProgram ||
      !pressureProgram ||
      !gradientSubtractProgram ||
      !displayProgram
    ) {
      return;
    }

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
      gl.STATIC_DRAW
    );

    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array([0, 1, 2, 0, 2, 3]),
      gl.STATIC_DRAW
    );

    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    function blit(target) {
      if (target == null) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      } else {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    }

    function createFBO(w, h, internalFormat, format, type, param) {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        internalFormat,
        w,
        h,
        0,
        format,
        type,
        null
      );

      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      );
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);

      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1.0 / w,
        texelSizeY: 1.0 / h,
        attach(id) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    }

    function createDoubleFBO(w, h, internalFormat, format, type, param) {
      let fbo1 = createFBO(w, h, internalFormat, format, type, param);
      let fbo2 = createFBO(w, h, internalFormat, format, type, param);
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1;
        },
        set read(val) {
          fbo1 = val;
        },
        get write() {
          return fbo2;
        },
        set write(val) {
          fbo2 = val;
        },
        swap() {
          const temp = fbo1;
          fbo1 = fbo2;
          fbo2 = temp;
        },
      };
    }

    function getResolution(resolution) {
      let aspectRatio = gl.drawingBufferWidth / Math.max(gl.drawingBufferHeight, 1);
      if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;
      const min = Math.round(resolution);
      const max = Math.round(resolution * aspectRatio);
      return gl.drawingBufferWidth > gl.drawingBufferHeight
        ? { width: max, height: min }
        : { width: min, height: max };
    }

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        return true;
      }
      return false;
    };

    resizeCanvas();

    const simRes = getResolution(FLUID_CONFIG.SIM_RESOLUTION);
    const dyeRes = getResolution(FLUID_CONFIG.DYE_RESOLUTION);

    const outputTexture = createDoubleFBO(
      dyeRes.width,
      dyeRes.height,
      rgbaFormat.internalFormat,
      rgbaFormat.format,
      halfFloatTexType,
      filtering
    );
    const velocity = createDoubleFBO(
      simRes.width,
      simRes.height,
      rgFormat.internalFormat,
      rgFormat.format,
      halfFloatTexType,
      filtering
    );
    const divergence = createFBO(
      simRes.width,
      simRes.height,
      rFormat.internalFormat,
      rFormat.format,
      halfFloatTexType,
      gl.NEAREST
    );
    const curl = createFBO(
      simRes.width,
      simRes.height,
      rFormat.internalFormat,
      rFormat.format,
      halfFloatTexType,
      gl.NEAREST
    );
    const pressure = createDoubleFBO(
      simRes.width,
      simRes.height,
      rFormat.internalFormat,
      rFormat.format,
      halfFloatTexType,
      gl.NEAREST
    );

    const bgTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, bgTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let imageLoaded = false;
    let imgWidth = 1920;
    let imgHeight = 1080;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;
    img.onload = () => {
      imgWidth = img.naturalWidth || 1920;
      imgHeight = img.naturalHeight || 1080;
      gl.bindTexture(gl.TEXTURE_2D, bgTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      imageLoaded = true;
    };

    const pointer = {
      x: 0.5,
      y: 0.5,
      prevX: 0.5,
      prevY: 0.5,
      dx: 0,
      dy: 0,
      moved: false,
      hasInit: false,
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (e.clientX - rect.left) / rect.width;
      const y = 1.0 - (e.clientY - rect.top) / rect.height;

      if (!pointer.hasInit) {
        pointer.x = x;
        pointer.y = y;
        pointer.prevX = x;
        pointer.prevY = y;
        pointer.hasInit = true;
        return;
      }

      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = x;
      pointer.y = y;
      pointer.dx = (pointer.x - pointer.prevX) * 5.0;
      pointer.dy = (pointer.y - pointer.prevY) * 5.0;
      pointer.moved =
        Math.abs(pointer.dx) > 0.0001 || Math.abs(pointer.dy) > 0.0001;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", resizeCanvas);

    function splat(x, y, dx, dy) {
      splatProgram.bind();
      gl.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
      gl.uniform1f(
        splatProgram.uniforms.aspectRatio,
        canvas.width / Math.max(canvas.height, 1)
      );
      gl.uniform2f(splatProgram.uniforms.point, x, y);
      gl.uniform3f(splatProgram.uniforms.color, dx, dy, 0.0);
      gl.uniform1f(
        splatProgram.uniforms.radius,
        FLUID_CONFIG.SPLAT_RADIUS
      );
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(splatProgram.uniforms.uTarget, outputTexture.read.attach(0));
      gl.uniform3f(splatProgram.uniforms.color, 1.0, 0.0, 0.0);
      blit(outputTexture.write);
      outputTexture.swap();
    }

    let lastTime = performance.now();
    let animationFrameId;

    const step = (dt) => {
      gl.disable(gl.BLEND);

      // Curl
      curlProgram.bind();
      gl.uniform2f(
        curlProgram.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
      blit(curl);

      // Vorticity
      vorticityProgram.bind();
      gl.uniform2f(
        vorticityProgram.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(vorticityProgram.uniforms.uCurl, curl.attach(1));
      gl.uniform1f(vorticityProgram.uniforms.curl, FLUID_CONFIG.CURL);
      gl.uniform1f(vorticityProgram.uniforms.dt, dt);
      blit(velocity.write);
      velocity.swap();

      // Divergence
      divergenceProgram.bind();
      gl.uniform2f(
        divergenceProgram.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl.uniform1i(
        divergenceProgram.uniforms.uVelocity,
        velocity.read.attach(0)
      );
      blit(divergence);

      // Clear pressure
      clearProgram.bind();
      gl.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
      gl.uniform1f(
        clearProgram.uniforms.value,
        FLUID_CONFIG.PRESSURE_DISSIPATION
      );
      blit(pressure.write);
      pressure.swap();

      // Pressure solve
      pressureProgram.bind();
      gl.uniform2f(
        pressureProgram.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl.uniform1i(
        pressureProgram.uniforms.uDivergence,
        divergence.attach(0)
      );
      for (let i = 0; i < FLUID_CONFIG.PRESSURE_ITERATIONS; i++) {
        gl.uniform1i(
          pressureProgram.uniforms.uPressure,
          pressure.read.attach(1)
        );
        blit(pressure.write);
        pressure.swap();
      }

      // Gradient subtract
      gradientSubtractProgram.bind();
      gl.uniform2f(
        gradientSubtractProgram.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      gl.uniform1i(
        gradientSubtractProgram.uniforms.uPressure,
        pressure.read.attach(0)
      );
      gl.uniform1i(
        gradientSubtractProgram.uniforms.uVelocity,
        velocity.read.attach(1)
      );
      blit(velocity.write);
      velocity.swap();

      // Advect velocity
      advectionProgram.bind();
      gl.uniform2f(
        advectionProgram.uniforms.texelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
      const velId = velocity.read.attach(0);
      gl.uniform1i(advectionProgram.uniforms.uVelocity, velId);
      gl.uniform1i(advectionProgram.uniforms.uSource, velId);
      gl.uniform1f(advectionProgram.uniforms.dt, dt);
      gl.uniform1f(
        advectionProgram.uniforms.dissipation,
        FLUID_CONFIG.VELOCITY_DISSIPATION
      );
      blit(velocity.write);
      velocity.swap();

      // Advect disturbance offset
      gl.uniform2f(
        advectionProgram.uniforms.texelSize,
        outputTexture.texelSizeX,
        outputTexture.texelSizeY
      );
      gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(
        advectionProgram.uniforms.uSource,
        outputTexture.read.attach(1)
      );
      gl.uniform1f(
        advectionProgram.uniforms.dissipation,
        FLUID_CONFIG.DENSITY_DISSIPATION
      );
      blit(outputTexture.write);
      outputTexture.swap();
    };

    const render = () => {
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.016667);
      lastTime = now;

      resizeCanvas();

      if (pointer.moved) {
        pointer.moved = false;
        splat(
          pointer.x,
          pointer.y,
          pointer.dx * FLUID_CONFIG.SPLAT_FORCE * 0.15,
          pointer.dy * FLUID_CONFIG.SPLAT_FORCE * 0.15
        );
      }

      step(dt);

      if (imageLoaded) {
        displayProgram.bind();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, bgTexture);
        gl.uniform1i(displayProgram.uniforms.uImage, 0);
        gl.uniform1i(
          displayProgram.uniforms.uOutput,
          outputTexture.read.attach(1)
        );
        gl.uniform1i(
          displayProgram.uniforms.uVelocity,
          velocity.read.attach(2)
        );
        gl.uniform2f(
          displayProgram.uniforms.uResolution,
          canvas.width,
          canvas.height
        );
        gl.uniform2f(
          displayProgram.uniforms.uImageResolution,
          imgWidth,
          imgHeight
        );
        gl.uniform1f(
          displayProgram.uniforms.uFocalX,
          window.innerWidth >= 768 ? 0.5 : 0.56
        );
        gl.uniform1f(
          displayProgram.uniforms.uDisturbPower,
          FLUID_CONFIG.DISTURB_POWER
        );
        blit(null);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resizeCanvas);
      gl.deleteTexture(bgTexture);
      gl.deleteBuffer(quadBuffer);
      gl.deleteBuffer(indexBuffer);
    };
  }, [imageSrc, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
