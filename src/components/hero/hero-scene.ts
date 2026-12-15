import * as THREE from "three";
import { ease, heroBackdrop, heroRoomImages, smooth } from "./hero-scene-data";

// Fragment shader and scene geometry from the Euphoria HTML reference.
const fragment = `
varying vec2 v;
uniform sampler2D art,one,two;
uniform float time,s,ratio,rad,fade;
uniform vec2 mouse;
float hash(vec2 p){return fract(sin(dot(mod(p,300.),vec2(125.1,311.7)))*43758.54);}
float noise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
}
vec2 fit(vec2 q,float a){return .5+q*min(vec2(1.),vec2(ratio/a,a/ratio));}
void main(){
 vec2 uv=vec2(v.x,1.-v.y);
 float enter=smoothstep(.03,1.,s),exitRoom=smoothstep(1.42,2.29,s),end=smoothstep(2.67,3.5,s);
 vec2 center=vec2(.5,.447);
 vec2 q=(uv-center)*vec2(ratio,1.);
 float d=length(q),theta=atan(q.y,q.x);
 float zoom=1.+enter*enter*(2.5+ratio*2.6);
 vec2 pos=center+(uv-center)/zoom+mouse*.018;
 float dep=max(0.,pos.y-.73);
 vec2 P=pos;
 if(dep>0.){
 float z=pow(dep,.72);
 vec2 a=vec2((pos.x-.5)*ratio*19./(.32+z),z*325.-time*2.);
 float rip=noise(a)+noise(a*2.7+time)*.52+noise(a*5.7-time)*.2-.86;
 P.y=.73-dep*1.18+rip*(.005+z*.28);
 P.x+=rip*z*.09/ratio;
 }
 vec3 color=texture2D(art,vec2(P.x,1.-P.y)).rgb;
 if(dep>0.)color=color*vec3(.85,.76,.98)*(.95-dep*2.4)+vec3(.009,.004,.03);
 float dist=d/zoom;
 float wave=sin(theta*9.+time*2.)*sin(theta*5.-time)*.035;
 float lens=1.-smoothstep(rad-.012,rad+.012,dist-wave*sin(enter*3.14159));
 float gate=clamp(smoothstep(.04,.44,enter)*lens+smoothstep(.72,1.,enter),0.,1.);
 vec2 b=v-.5+mouse*.026;
 b+=normalize(b+0.00001)*sin(enter*3.14159)*.09*sin(d*10.-time);
 float swirl=sin(exitRoom*3.14159);
 float a=swirl*(1.9-d*2.5);
 b=mat2(cos(a),-sin(a),sin(a),cos(a))*b;
 vec3 roomA=texture2D(one,fit(b*(1.-.14*s),2.)).rgb;
 vec3 roomB=texture2D(two,fit(b*(1.16-.095*s),1.5)).rgb;
 float mixRoom=1.-smoothstep(exitRoom*2.-.23,exitRoom*2.+.17,d+.19*sin(theta*3.+d*6.+time)*swirl+.12);
 vec3 rooms=mix(roomA,roomB,mixRoom)*(.83-.22*cos(uv.y*6.28)-.16*end);
 rooms*=.68+.26*smoothstep(.1,.65,d);
 color=mix(color,rooms,gate);
 color+=vec3(1.,.53,.39)*exp(-abs(dist-rad)*145.)*sin(3.14159*enter)*1.8;
 color+=vec3(.87,.26,.56)*swirl*exp(-abs(d-exitRoom*1.35)*30.);
 color*=1.-.27*dot(v-.5,v-.5);
 gl_FragColor=vec4(color*fade,1.);
}`;

function createWebGL(
  view: HTMLCanvasElement,
  plate: HTMLCanvasElement,
  images: HTMLImageElement[],
) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: view,
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(54, 1, 0.05, 60);
  const tex = (im: HTMLImageElement | HTMLCanvasElement) => {
    const t = new THREE.Texture(im);
    t.minFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return { value: t };
  };
  const mat = new THREE.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms: {
      art: tex(plate),
      one: tex(images[1]),
      two: tex(images[2]),
      time: { value: 0 },
      s: { value: 0 },
      ratio: { value: 1 },
      rad: { value: 1 },
      fade: { value: 1 },
      mouse: { value: new THREE.Vector2() },
    },
    vertexShader:
      "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: fragment,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  plane.frustumCulled = false;
  plane.renderOrder = -10;
  scene.add(plane);
  const petals: THREE.Mesh[] = [];
  const geo = new THREE.SphereGeometry(1, 16, 12, 0, Math.PI, 0, Math.PI),
    pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    pos.setXYZ(
      i,
      x * (0.66 + 0.23 * y),
      y * 0.84 + Math.cos(x * 4) * 0.07,
      z * 0.38 + x * y * 0.26 + x * x * 0.48,
    );
  }
  geo.computeVertexNormals();
  const light = new THREE.DirectionalLight(0xffc7ba, 3.1);
  light.position.set(-2, 4, 2);
  scene.add(light, new THREE.HemisphereLight(0xffd0ed, 0x4c0a3b, 1.3));
  const silk = new THREE.MeshPhongMaterial({
    color: 0xb51650,
    specular: 0xeb637e,
    shininess: 18,
    side: THREE.DoubleSide,
  });
  for (let i = 0; i < 48; i++) {
    const petal = new THREE.Mesh(geo, silk);
    scene.add(petal);
    petals.push(petal);
  }
  const cloud = new THREE.BufferGeometry(),
    pts = [];
  for (let i = 0; i < 1550; i++)
    pts.push(
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 12,
      -Math.random() * 33,
    );
  cloud.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  scene.add(
    new THREE.Points(
      cloud,
      new THREE.PointsMaterial({
        color: 0xffc097,
        size: 0.019,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
      }),
    ),
  );
  return {
    render(
      p: number,
      t: number,
      age: number,
      fade: number,
      mx: number,
      my: number,
    ) {
      const u = mat.uniforms;
      const aspect = u.ratio.value;
      u.time.value = t;
      u.s.value = p;
      u.mouse.value.set(mx, my);
      u.fade.value = fade;
      camera.position.set(
        mx * 0.22,
        -my * 0.18,
        5 - p * 6 + 5 * (1 - ease(age / 3)),
      );
      for (let i = 0; i < petals.length; i++) {
        const petal = petals[i],
          a = i * 132.729,
          d = 2.2 + ((i * 0.918) % 13),
          depth = d - p * 6 + 5 * (1 - ease(age / 3)),
          f = (i * 0.382 + t * (0.022 + 0.004 * (i % 6))) % 1;
        const x =
          (i % 2 ? 1 : -1) * (0.21 + 0.34 * (0.5 + 0.5 * Math.sin(a))) +
          Math.sin(t * 0.43 + i) * 0.076;
        petal.position.set(x * d * aspect, (0.58 - f * 1.16) * d, 5 - d);
        petal.rotation.set(t * 0.76 + i, i + t * 0.46, t * 0.58 + i * 4);
        petal.scale.setScalar(
          Math.min(1, Math.max(0, depth * 0.7)) *
            fade *
            (0.016 + (0.056 * (i % 9)) / 9) *
            Math.min(1, aspect + 0.13),
        );
      }
      renderer.render(scene, camera);
    },
    resize(aspect: number, radius: number) {
      renderer.setSize(plate.width, plate.height, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      mat.uniforms.ratio.value = aspect;
      mat.uniforms.rad.value = radius;
    },
    updateTexture() {
      mat.uniforms.art.value.needsUpdate = true;
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      for (const texture of [
        mat.uniforms.art,
        mat.uniforms.one,
        mat.uniforms.two,
      ]) {
        texture.value.dispose();
      }
    },
  };
}

export async function loadHeroImages() {
  const images = [heroBackdrop, heroRoomImages[0][0], heroRoomImages[1][0]].map(
    (src) => {
      const image = new Image();
      image.src = src;
      return image;
    },
  );
  await Promise.all(images.map((image) => image.decode()));
  return images;
}

export function createHeroScene(
  view: HTMLCanvasElement,
  fallback: HTMLCanvasElement,
  images: HTMLImageElement[],
) {
  const plate = document.createElement("canvas");
  const context = plate.getContext("2d");
  const flat = fallback.getContext("2d");
  if (!context || !flat) return null;
  const c = context;
  const gpu = createWebGL(view, plate, images);
  let R = 0;
  let prev = -1;
  fallback.hidden = Boolean(gpu);
  view.hidden = !gpu;

  function paint(draw: number) {
    const W = plate.width,
      H = plate.height,
      x = W / 2,
      y = H * 0.447,
      r = R * H;
    c.fillStyle = "#0a0516";
    c.fillRect(0, 0, W, H);
    c.drawImage(images[0], x - 1.08 * H, -0.04 * H, 2.16 * H, 0.775 * H);
    c.save();
    c.translate(x, y);
    function glow(a: number, b: number, size: number, color: string) {
      const g = c.createRadialGradient(a, b, 0, a, b, size);
      g.addColorStop(0, color);
      g.addColorStop(1, "transparent");
      c.fillStyle = g;
      c.fillRect(a - size, b - size, size * 2, size * 2);
    }
    c.globalCompositeOperation = "lighter";
    glow(0, r * 0.78, r * 1.6, "rgba(161,23,77,.36)");
    const from = -Math.PI * 0.5,
      ang = Math.PI * draw;
    function arc(radius: number, thick: number, color: string) {
      c.beginPath();
      c.arc(0, 0, radius, from - ang, from + ang);
      c.strokeStyle = color;
      c.lineWidth = thick;
      c.stroke();
    }
    for (const [k, o] of [
      [0.25, 0.04],
      [0.13, 0.07],
      [0.073, 0.1],
      [0.038, 0.22],
      [0.019, 0.42],
      [0.009, 0.72],
      [0.004, 1],
    ])
      arc(r, r * k, "rgba(255,83,121," + o + ")");
    arc(r, Math.max(1.3, H * 0.0018), "#ffdfb6");
    arc(r * 1.047, 0.75, "#feac9866");
    for (const j of [-1, 1]) {
      const a = from + ang * j;
      glow(Math.cos(a) * r, Math.sin(a) * r, r * 0.38, "rgba(255,90,68,.65)");
      glow(Math.cos(a) * r, Math.sin(a) * r, r * 0.08, "#ffb485");
    }
    let seed = 1209;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 1800; i++) {
      const a = from + (rand() - 0.5) * Math.PI * 2,
        b = r * (1 + (rand() - 0.49) ** 3 * 1.7),
        d = rand() ** 3;
      if (Math.abs(a - from) > ang) continue;
      c.fillStyle = "rgba(255,178,132," + (0.25 + d * 0.65) + ")";
      c.fillRect(Math.cos(a) * b, Math.sin(a) * b, d * 2 + 0.4, d * 2 + 0.4);
    }
    c.restore();
    gpu?.updateTexture();
  }

  function drawFlat(
    flat: CanvasRenderingContext2D,
    p: number,
    t: number,
    fade: number,
    mx: number,
    my: number,
  ) {
    const view = flat.canvas;
    const W = view.width,
      H = view.height,
      enter = smooth(p),
      exit = smooth((p - 1.42) / 0.88),
      z = 1 + enter ** 2 * 5;
    flat.fillStyle = "#080413";
    flat.fillRect(0, 0, W, H);
    flat.save();
    flat.globalAlpha = fade;
    flat.translate(W * (0.5 - mx * 0.012), H * (0.447 - my * 0.012));
    flat.scale(z, z);
    flat.translate(-W * 0.5, -H * 0.447);
    flat.drawImage(plate, 0, 0);
    for (let j = 0; j < H * 0.27; j += 2) {
      const f = j / H,
        k =
          Math.sin(j * 13.9 + t * 2) +
          Math.sin(1.43 * j - t) +
          0.55 * Math.cos(j * 0.38 + t * 3);
      flat.globalAlpha = fade * (0.85 - f * 2.7);
      flat.drawImage(
        plate,
        0,
        H * 0.73 - j * 1.3 + k * (1 + j * 0.085),
        W,
        2,
        k * f * 12 - 6,
        H * 0.73 + j,
        W + 12,
        2.1,
      );
    }
    flat.restore();
    function room(i: number, a: number, b: number) {
      const im = images[i],
        sc = Math.max(W / im.width, H / im.height) * (1 + 0.12 * p);
      flat.save();
      flat.translate(W / 2, H / 2);
      flat.globalAlpha = a;
      flat.beginPath();
      flat.arc(0, 0, b, 0, 7);
      flat.clip();
      flat.fillStyle = "#080413";
      flat.fillRect(-W, -H, 2 * W, 2 * H);
      flat.globalAlpha = a * 0.64;
      flat.rotate(Math.sin(exit * Math.PI) * 0.21);
      flat.drawImage(
        im,
        (-im.width * sc) / 2,
        (-im.height * sc) / 2,
        im.width * sc,
        im.height * sc,
      );
      flat.restore();
    }
    if (enter) room(1, smooth(enter * 3), R * H * z + enter ** 3 * W);
    if (exit) room(2, 1, exit * Math.hypot(W, H) * 0.56);
    for (let i = 1; i < 40; i++) {
      const u = i * 0.7239 + t * 0.009,
        l = i * 0.3231 + t * 0.034,
        sz = ((i % 7) + 1) * W * 0.0017;
      flat.save();
      flat.translate((u % 1) * W + Math.sin(l * 8) * 47, (l % 1) * H);
      flat.rotate(i + t * 0.52);
      flat.scale(sz, sz * (0.14 + 0.7 * Math.abs(Math.sin(t + i))));
      const silk = flat.createLinearGradient(-1, -0.8, 0.7, 1);
      silk.addColorStop(0, "#ffb0ac");
      silk.addColorStop(0.33, "#f03768");
      silk.addColorStop(0.72, "#9b0949");
      silk.addColorStop(1, "#ff7292");
      flat.fillStyle = silk;
      flat.globalAlpha = 0.77 * fade;
      flat.beginPath();
      flat.moveTo(-1, 0);
      flat.bezierCurveTo(-0.5, -1.2, 1.3, -1, 1, -0.22);
      flat.bezierCurveTo(1.2, 0.9, 0.16, 1, -1, 0);
      flat.fill();
      flat.restore();
    }
  }

  return {
    render(p: number, t: number, age: number, mx: number, my: number) {
      const draw = ease((age - 0.05) / 2.45);
      const fade = smooth(age / 1.26);
      if (draw !== prev) {
        paint(draw);
        prev = draw;
      }
      if (gpu && !view.hidden) {
        gpu.render(p, t, age, fade, mx, my);
      } else if (flat) {
        drawFlat(flat, p, t, fade, mx, my);
      }
    },
    resize(width: number, height: number) {
      const aspect = width / height;
      R = Math.min(0.267, aspect * 0.405);
      const scale = Math.min(
        1.6,
        window.devicePixelRatio,
        1900 / width,
        1450 / height,
      );
      plate.width = fallback.width = Math.round(width * scale);
      plate.height = fallback.height = Math.round(height * scale);
      gpu?.resize(aspect, R);
      prev = -1;
    },
    dispose() {
      gpu?.dispose();
    },
  };
}
