// 3B otobüs. Otobüs hep -Z yönüne gider; dünya ve güneş ona göre döner. +X = yolcunun sağı.
import * as T from 'three';

const R = Math.PI / 180;
const renk = (h) => new T.Color(h);
const kar = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));

// Güneş yüksekliğine göre gökyüzü: [alt, tepe, ufuk, zemin ışığı, güneş rengi, güneş gücü, ortam gücü]
const GOK = [
  [-14, '#0c1c3a', '#2b4d74', '#22343c', '#9fc0ff', 1.1, 1.5],
  [-5, '#14284e', '#7a4a5e', '#1d2b36', '#ff9a5a', 0, 1.0],
  [0.5, '#35588c', '#ff9d5c', '#4d4a48', '#ff8a3c', 1.3, 0.9],
  [9, '#4c8fc4', '#ffd9a0', '#6f7a62', '#ffc27a', 3.4, 1.0],
  [28, '#3f94d6', '#cfe9f2', '#7f9468', '#fff0d2', 4.4, 1.15],
  [75, '#2f86d1', '#c4e6f5', '#86a06c', '#fffaf0', 4.8, 1.2],
].map(([a, t, u, z, g, s, o]) => ({ a, t: renk(t), u: renk(u), z: renk(z), g: renk(g), s, o }));

export function sahneKur(kap) {
  const r = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  r.toneMapping = T.ACESFilmicToneMapping;
  kap.append(r.domElement);

  const s = new T.Scene();
  s.fog = new T.Fog('#cfe9f2', 60, 230);
  const kam = new T.PerspectiveCamera(32, 1, 0.5, 600);

  const gokMat = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { tepe: { value: renk('#3f94d6') }, ufuk: { value: renk('#cfe9f2') }, gun: { value: new T.Vector3(0, 1, 0) }, gr: { value: renk('#fff') }, gece: { value: 0 } },
    vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 v;uniform vec3 tepe,ufuk,gun,gr;uniform float gece;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
      void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(ufuk,tepe,pow(y,.55));
      float k=max(dot(d,normalize(gun)),0.);c+=gr*(pow(k,900.)*3.+pow(k,40.)*.35+pow(k,6.)*.16)*(1.-gece);
      vec3 q=floor(d*170.);float st=step(.9975,h(q))*smoothstep(.05,.3,d.y);c+=st*gece*.8;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
  });
  s.add(new T.Mesh(new T.SphereGeometry(400, 48, 24), gokMat));

  const ortam = new T.HemisphereLight('#cfe9f2', '#7f9468', 1);
  const gun = new T.DirectionalLight('#fff', 4);
  gun.castShadow = true;
  gun.shadow.mapSize.set(2048, 2048);
  Object.assign(gun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 120 });
  gun.shadow.bias = -0.0006;
  gun.shadow.normalBias = 0.025;
  s.add(ortam, gun, gun.target);

  // --- zemin ve yol
  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
  const kutu = (w, h, d) => new T.BoxGeometry(w, h, d);
  const cim = new T.Mesh(new T.PlaneGeometry(800, 800), mat('#8a9d5e', { roughness: 1 }));
  cim.rotation.x = -Math.PI / 2; cim.position.y = -0.06; cim.receiveShadow = true;
  const yol = new T.Mesh(new T.PlaneGeometry(11.5, 800), mat('#3d464b'));
  yol.rotation.x = -Math.PI / 2; yol.receiveShadow = true;
  const banket = new T.Mesh(new T.PlaneGeometry(15, 800), mat('#a89c80', { roughness: 1 }));
  banket.rotation.x = -Math.PI / 2; banket.position.y = -0.03; banket.receiveShadow = true;
  s.add(cim, banket, yol);
  const beyaz = mat('#eef4ee');
  for (const x of [-5.3, 5.3]) {
    const c = new T.Mesh(new T.PlaneGeometry(0.16, 800), beyaz);
    c.rotation.x = -Math.PI / 2; c.position.set(x, 0.01, 0); c.receiveShadow = true; s.add(c);
  }
  // Otobüs sağ şeritte: şerit ortası -2.6
  const ORTA = -2.6, kayan = [];
  const kayanEkle = (mesh, n, boy, yerlestir) => {
    const d = new T.Object3D(), v = Array.from({ length: n }, (_, i) => yerlestir(i));
    mesh.frustumCulled = false; s.add(mesh);
    kayan.push((yolAlinan) => {
      v.forEach((p, i) => {
        const z = ((((p.z + yolAlinan) % boy) + boy) % boy) - boy * 0.72;
        d.position.set(p.x, p.y || 0, z); d.scale.set(p.s || 1, p.sy || p.s || 1, p.s || 1); d.rotation.y = p.r || 0;
        d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    });
  };
  let tohum = 7;
  const ras = () => ((tohum = (tohum * 16807) % 2147483647) / 2147483647);
  const serit = new T.InstancedMesh(new T.PlaneGeometry(0.16, 3).rotateX(-Math.PI / 2), beyaz, 36);
  serit.receiveShadow = true;
  kayanEkle(serit, 36, 288, (i) => ({ x: ORTA + 2.6, y: 0.012, z: i * 8 }));

  const yan = () => (ras() < 0.5 ? -1 : 1) * (12 + ras() ** 1.5 * 85);
  const agaclar = Array.from({ length: 380 }, () => ({ x: yan(), z: ras() * 280, s: 0.7 + ras() * 0.9, r: ras() * 6 }));
  const govde = new T.InstancedMesh(new T.CylinderGeometry(0.13, 0.2, 1.6, 6).translate(0, 0.8, 0), mat('#6b4f3a'), 380);
  const servi = new T.IcosahedronGeometry(1.25, 1).scale(1, 1.15, 1).translate(0, 2.5, 0);
  const yaprak = new T.InstancedMesh(servi, mat('#fff', { flatShading: true, roughness: 1 }), 380);
  const tonlar = ['#5f8a3e', '#7fa045', '#467a4a', '#a9a548'].map(renk);
  for (let i = 0; i < 380; i++) yaprak.setColorAt(i, tonlar[i % 4]);
  for (const m of [govde, yaprak]) { m.castShadow = true; m.receiveShadow = true; kayanEkle(m, 380, 280, (i) => agaclar[i]); }
  const cali = new T.InstancedMesh(new T.IcosahedronGeometry(0.5, 0).scale(1.3, 0.7, 1), mat('#b3a35a', { flatShading: true, roughness: 1 }), 160);
  cali.castShadow = true;
  kayanEkle(cali, 160, 280, () => ({ x: (ras() < 0.5 ? -1 : 1) * (8.6 + ras() * 40), y: 0.1, z: ras() * 280, s: 0.4 + ras() }));
  const direk = new T.InstancedMesh(kutu(0.1, 1, 0.1).translate(0, 0.5, 0), beyaz, 28);
  direk.castShadow = true;
  kayanEkle(direk, 28, 280, (i) => ({ x: i % 2 ? 6.6 : -6.6, z: (i >> 1) * 20 }));
  // tarlalar: yol boyunca ekili şeritler
  const tarla = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mat('#fff', { roughness: 1 }), 44);
  tarla.receiveShadow = true;
  ['#d9b95c', '#a8b35a', '#c99f54', '#7f9a50', '#b98a55'].map(renk).forEach((c, k) => { for (let i = k; i < 44; i += 5) tarla.setColorAt(i, c); });
  const d2 = new T.Object3D(), tv = Array.from({ length: 44 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (i % 4 < 2 ? 26 : 66), z: (i >> 2) * 26, w: i % 4 < 2 ? 32 : 44 }));
  tarla.frustumCulled = false; s.add(tarla);
  kayan.push((ya) => { tv.forEach((p, i) => { d2.position.set(p.x, -0.045, ((p.z + ya) % 286) - 206); d2.scale.set(p.w, 1, 25); d2.updateMatrix(); tarla.setMatrixAt(i, d2.matrix); }); tarla.instanceMatrix.needsUpdate = true; });
  // uzak tepeler: dünya dönünce onlar da döner
  const tepeler = new T.Group();
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + ras() * 0.1, u = 120 + ras() * 50, h = 8 + ras() * 24;
    const m = new T.Mesh(new T.ConeGeometry(24 + ras() * 28, h, 7, 1), mat(['#7d8f63', '#8d9a75', '#74886f'][i % 3], { flatShading: true, roughness: 1 }));
    m.position.set(Math.sin(a) * u, h / 2 - 2, Math.cos(a) * u); m.rotation.y = ras() * 6; tepeler.add(m);
  }
  s.add(tepeler);

  // --- otobüs: gövde kesit gibi, çatı saydam ama gölge düşürür
  const bus = new T.Group(); bus.position.x = ORTA + 5.2 - 0.0; s.add(bus);
  const ekle = (geo, m, x, y, z, golge = true) => {
    const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = golge; o.receiveShadow = true; bus.add(o); return o;
  };
  const W = 2.7, L = 12.4, TAB = 1.15, CAM = 2.05, UST = 3.35;
  const boya = mat('#f3f6f1', { roughness: 0.35, metalness: 0.05 }), koyu = mat('#12323d', { roughness: 0.4 }), turuncu = mat('#f06a1f', { roughness: 0.4 });
  const cam = new T.MeshStandardMaterial({ color: '#a8d4e0', transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.2, depthWrite: false });
  ekle(kutu(W, 0.12, L), mat('#5e7078'), 0, TAB, 0);
  ekle(kutu(W - 0.1, 0.62, L - 0.3), koyu, 0, 0.8, 0);
  for (const x of [-1, 1]) {
    ekle(kutu(0.09, CAM - 0.55, L), boya, x * (W / 2), 0.55 + (CAM - 0.55) / 2, 0);
    ekle(kutu(0.1, 0.2, L), turuncu, x * (W / 2 + 0.01), 1.0, 0);
    ekle(kutu(0.09, 0.16, L), boya, x * (W / 2), UST, 0);
    for (let i = 0; i <= 7; i++) ekle(kutu(0.08, UST - CAM, i % 7 ? 0.09 : 0.2), koyu, x * (W / 2), (UST + CAM) / 2, -L / 2 + 0.1 + (i * (L - 0.2)) / 7);
    ekle(kutu(0.03, UST - CAM, L - 0.3), cam, x * (W / 2), (UST + CAM) / 2, 0, false);
    // ayna
    ekle(kutu(0.1, 0.5, 0.22), koyu, x * (W / 2 + 0.32), 2.5, -L / 2 - 0.25);
    ekle(kutu(0.4, 0.06, 0.06), koyu, x * (W / 2 + 0.12), 2.78, -L / 2 - 0.15);
    for (const z of [-3.9, 3.1, 4.5]) {
      const t = ekle(new T.CylinderGeometry(0.52, 0.52, 0.34, 28).rotateZ(Math.PI / 2), mat('#1d2427'), x * (W / 2 - 0.12), 0.52, z);
      const j = ekle(new T.CylinderGeometry(0.26, 0.26, 0.36, 14).rotateZ(Math.PI / 2), mat('#c9d2d0', { metalness: 0.5, roughness: 0.4 }), x * (W / 2 - 0.12), 0.52, z);
      t.userData.teker = j.userData.teker = true;
    }
    ekle(kutu(0.42, 0.18, 0.06), new T.MeshStandardMaterial({ color: '#fff', emissive: '#fff2c8', emissiveIntensity: 1 }), x * 0.98, 0.95, -L / 2 - 0.03, false);
    ekle(kutu(0.3, 0.3, 0.06), new T.MeshStandardMaterial({ color: '#a00', emissive: '#ff2a1a', emissiveIntensity: 0.7 }), x * 1.05, 1.15, L / 2 + 0.03, false);
  }
  ekle(kutu(W, 1.15, 0.1), boya, 0, 1.12, -L / 2);
  ekle(kutu(W, 1.5, 0.1), boya, 0, 1.3, L / 2);
  ekle(kutu(W - 0.1, UST - 1.7, 0.04), cam, 0, (UST + 1.7) / 2, -L / 2, false);
  ekle(kutu(W - 0.1, UST - CAM, 0.04), cam, 0, (UST + CAM) / 2, L / 2, false);
  const catiMat = new T.MeshStandardMaterial({ color: '#f3f6f1', transparent: true, opacity: 0.07, depthWrite: false });
  const cati = ekle(kutu(W + 0.05, 0.08, L), catiMat, 0, UST + 0.1, 0);
  cati.receiveShadow = false;
  for (const x of [-1, 1]) ekle(kutu(0.12, 0.1, L + 0.05), boya, x * (W / 2 - 0.02), UST + 0.12, 0);
  for (const z of [-1, 1]) ekle(kutu(W, 0.1, 0.12), boya, 0, UST + 0.12, z * (L / 2));

  // koltuklar: 11 sıra, 2+2
  const SIRA = 11, X = [-1.02, -0.52, 0.52, 1.02], N = SIRA * 4;
  const kMat = mat('#fff', { roughness: 0.75 });
  const oturak = new T.InstancedMesh(kutu(0.46, 0.16, 0.5), kMat, N);
  const sirt = new T.InstancedMesh(kutu(0.46, 0.86, 0.14).translate(0, 0.43, 0), kMat, N);
  const baslik = new T.InstancedMesh(kutu(0.32, 0.2, 0.16), mat('#eef4ee'), N);
  const o = new T.Object3D();
  for (let i = 0; i < N; i++) {
    const x = X[i % 4], z = -3.9 + Math.floor(i / 4) * 0.9;
    o.rotation.set(0, 0, 0); o.position.set(x, TAB + 0.44, z); o.updateMatrix(); oturak.setMatrixAt(i, o.matrix);
    o.rotation.x = 0.16; o.position.set(x, TAB + 0.46, z + 0.24); o.updateMatrix(); sirt.setMatrixAt(i, o.matrix);
    o.position.set(x, TAB + 1.32, z + 0.37); o.updateMatrix(); baslik.setMatrixAt(i, o.matrix);
  }
  for (const m of [oturak, sirt, baslik]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; bus.add(m); }
  // şoför solda
  ekle(kutu(0.55, 0.9, 0.5), koyu, -0.75, TAB + 0.5, -4.95);
  const dir = ekle(new T.TorusGeometry(0.26, 0.035, 8, 24), koyu, -0.75, TAB + 0.95, -5.5); dir.rotation.x = -0.9;
  ekle(kutu(W - 0.2, 0.5, 0.4), koyu, 0, TAB + 0.5, -5.9);
  const icIsik = new T.PointLight('#ffd9a0', 0, 9, 1.6); icIsik.position.set(0, 3, 0); bus.add(icIsik);

  // seçilen taraf: koltukların üstünde yüzen ok
  const okMat = new T.MeshBasicMaterial({ color: '#19b5d8', toneMapped: false });
  const ok = new T.Group();
  ok.add(new T.Mesh(new T.ConeGeometry(0.34, 0.5, 4).rotateX(Math.PI).rotateY(Math.PI / 4), okMat));
  const sap = new T.Mesh(kutu(0.18, 0.4, 0.18), okMat); sap.position.y = 0.42; ok.add(sap);
  bus.add(ok);

  // --- durum
  const hedef = { goreli: 90, alt: 30, yon: 0 }, su = { goreli: 90, alt: 30, yon: 0 };
  let taraf = 0, mod = 'golge', ilk = true, kayma = 0, orbX = 0, orbY = 0, surukle = null, yolAlinan = 0;
  const kapali = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const soguk = renk('#2f8fae'), notrK = renk('#7f959b'), sicak = renk('#ff7a2a'), gecici = new T.Color();
  const boyaKoltuk = () => {
    for (let i = 0; i < N; i++) {
      const yanTaraf = X[i % 4] > 0 ? 1 : -1;
      const c = taraf === 0 ? notrK : yanTaraf === taraf ? (mod === 'golge' ? soguk : sicak) : notrK;
      gecici.copy(c); oturak.setColorAt(i, gecici); sirt.setColorAt(i, gecici);
    }
    oturak.instanceColor.needsUpdate = sirt.instanceColor.needsUpdate = true;
    okMat.color.set(mod === 'golge' ? '#19b5d8' : '#ff8a3c');
    ok.visible = taraf !== 0;
  };
  boyaKoltuk();

  const el = r.domElement;
  el.addEventListener('pointerdown', (e) => { surukle = [e.clientX, e.clientY, orbX, orbY]; el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing'; });
  el.addEventListener('pointermove', (e) => {
    if (!surukle) return;
    orbX = surukle[2] - (e.clientX - surukle[0]) * 0.006;
    orbY = Math.max(-0.25, Math.min(0.45, surukle[3] + (e.clientY - surukle[1]) * 0.004));
  });
  for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, () => { surukle = null; el.style.cursor = ''; });

  let gen = 1, yuk = 1;
  const boyut = () => {
    gen = kap.clientWidth; yuk = kap.clientHeight;
    r.setSize(gen, yuk, false); kam.aspect = gen / yuk;
    kam.fov = gen / yuk < 1.1 ? 44 : 42;
    // geniş ekranda bilet solda: görüntüyü sağa kaydır
    if (innerWidth > 860) kam.setViewOffset(gen, yuk, -200, 75, gen, yuk); else kam.clearViewOffset();
    kam.updateProjectionMatrix();
  };
  new ResizeObserver(boyut).observe(kap); boyut();

  const gokUygula = (alt) => {
    let i = 1; while (i < GOK.length - 1 && alt > GOK[i].a) i++;
    const a = GOK[i - 1], b = GOK[i], t = Math.min(1, Math.max(0, (alt - a.a) / (b.a - a.a)));
    const u = gokMat.uniforms;
    u.tepe.value.copy(a.t).lerp(b.t, t); u.ufuk.value.copy(a.u).lerp(b.u, t); u.gr.value.copy(a.g).lerp(b.g, t);
    u.gece.value = kar(1, 0, (alt + 12) / 10);
    s.fog.color.copy(u.ufuk.value);
    ortam.color.copy(u.ufuk.value).lerp(u.tepe.value, 0.35); ortam.groundColor.copy(a.z).lerp(b.z, t);
    ortam.intensity = kar(a.o, b.o, t) * 2.5;
    gun.color.copy(u.gr.value); gun.intensity = kar(a.s, b.s, t);
    icIsik.intensity = kar(34, 0, (alt + 3) / 6);
  };

  const acilar = (a, b, k) => a + ((((b - a) % 360) + 540) % 360 - 180) * k;
  let son = performance.now();
  const ciz = (simdi) => {
    const dt = Math.min(0.05, (simdi - son) / 1000); son = simdi;
    const k = ilk ? 1 : 1 - Math.exp(-dt * 5); ilk = false;
    su.goreli = acilar(su.goreli, hedef.goreli, k); su.yon = acilar(su.yon, hedef.yon, k); su.alt += (hedef.alt - su.alt) * k;
    gokUygula(su.alt);
    const h = (su.alt < -5 ? 48 : Math.max(su.alt, 0.8)) * R, g = su.goreli * R; // gece ışığı ay gibi yukarıdan
    const v = new T.Vector3(Math.sin(g) * Math.cos(h), Math.sin(h), -Math.cos(g) * Math.cos(h));
    gokMat.uniforms.gun.value.set(Math.sin(g) * Math.cos(su.alt * R), Math.sin(su.alt * R), -Math.cos(g) * Math.cos(su.alt * R));
    gun.target.position.set(bus.position.x, 1.5, 0); gun.position.copy(gun.target.position).addScaledVector(v, 60);
    tepeler.rotation.y = su.yon * R;
    if (!kapali) yolAlinan += dt * 15;
    kayan.forEach((f) => f(yolAlinan));
    for (const c of bus.children) if (c.userData.teker) c.rotation.x = -yolAlinan / 0.52;
    kayma += dt;
    bus.position.y = kapali ? 0 : Math.sin(kayma * 7) * 0.008;
    ok.position.set(taraf * 0.77, UST + 0.55 + (kapali ? 0 : Math.sin(kayma * 2.6) * 0.14), -0.2); ok.rotation.y = kapali ? 0 : kayma * 0.9;
    // kamera: arkadan yukarıdan, koltuklar görünsün
    const dar = gen / yuk < 1.1, uz = dar ? 27 : 22;
    const ya = 0.62 + orbX + (kapali || surukle ? 0 : Math.sin(kayma * 0.16) * 0.06), yu = (dar ? 0.5 : 0.4) + orbY;
    kam.position.set(bus.position.x + Math.sin(ya) * Math.cos(yu) * uz, 1.6 + Math.sin(yu) * uz, Math.cos(ya) * Math.cos(yu) * uz);
    kam.lookAt(bus.position.x, dar ? 3.2 : 3.4, -1.5);
    r.render(s, kam);
  };
  r.setAnimationLoop(ciz);

  return {
    an(a) { hedef.goreli = a.goreli; hedef.alt = a.alt; hedef.yon = a.yon; },
    taraf(t, m) { taraf = t; mod = m; boyaKoltuk(); },
    hemen() { ilk = true; },
  };
}
