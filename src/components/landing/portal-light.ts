import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

const fragmentShader = `
  varying vec2 vUv;
  uniform vec2 size;
  uniform float scroll;
  uniform float time;
  uniform float radius;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float halo(vec2 p, float rim, float phase) {
    float angle = atan(p.y, p.x);
    float shimmer = sin(17.0 * angle + time) * sin(31.0 * angle - time * 0.6);
    float edge = abs(length(p) - rim + shimmer * 0.0007);
    return exp(-edge * 65.0) * 0.24
      + exp(-edge * 245.0) * (0.28 + 0.12 * shimmer)
      + exp(-edge * 980.0) * phase;
  }

  void main() {
    vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
    float aspect = size.x / size.y;
    vec2 p = (uv - vec2(0.5, 0.46)) * vec2(aspect, 1.0);
    float rim = radius * (0.95 + scroll * 0.12);
    float light = halo(p, rim, 0.63);

    float waterline = 0.46 + rim * 0.89;
    float depth = uv.y - waterline;
    vec2 reflection = vec2(
      p.x + (sin(depth * 98.0 - time * 2.0) + 0.6 * sin(depth * 211.0 + time)) * depth * 0.69,
      waterline - 0.46 - depth * 1.58
    );
    float ripple = 0.62 + 0.38 * sin(depth * 227.0 + p.x * 17.0 + time * 2.0);
    light += step(0.0, depth) * exp(-max(0.0, depth) * 6.2) * ripple * halo(reflection, rim, 0.36);

    vec2 grid = vec2(p.x, p.y - scroll * 0.08) * 26.0;
    vec2 cell = floor(grid);
    float id = hash(cell);
    vec2 drift = 0.21 * vec2(sin(time * 0.62 + id * 31.0), -cos(time * 0.81 + id * 73.0));
    vec2 speck = fract(grid) - 0.5 - drift;
    speck.x += speck.y * (id - 0.5) * 1.7;
    float petal = exp(-dot(speck * vec2(9.0, 17.0), speck * vec2(9.0, 17.0)));
    float particles = petal * step(0.84, id) * (0.22 + 0.21 * sin(id * 71.0 + time))
      * smoothstep(0.12, 0.56, length(p)) * (1.0 - smoothstep(0.67, 1.16, length(p)));

    vec3 tint = mix(vec3(0.92, 0.35, 0.72), vec3(1.0, 0.91, 0.89), smoothstep(0.26, 0.9, light));
    gl_FragColor = vec4(tint, clamp(light + particles, 0.0, 0.94));
  }
`;

export function createPortalLight(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 3);
  camera.position.z = 1;
  const geometry = new PlaneGeometry(2, 2);
  const uniforms = {
    size: { value: new Vector2() },
    scroll: { value: 0 },
    time: { value: 0 },
    radius: { value: 0.3 },
  };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,
    fragmentShader,
  });
  scene.add(new Mesh(geometry, material));

  return {
    resize(width: number, height: number, diameter: number) {
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.25, 1440 / width, 950 / height),
      );
      renderer.setSize(width, height, false);
      uniforms.size.value.set(width, height);
      uniforms.radius.value = diameter / (height * 2);
    },
    render(scroll: number, time: number) {
      uniforms.scroll.value = scroll;
      uniforms.time.value = time;
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
