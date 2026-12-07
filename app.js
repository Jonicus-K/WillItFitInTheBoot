// Authentic 3D Detailed Cargo Builders & Textures
const _textureCache = {};

function getTVBoxTexture() {
  if (_textureCache['tv_box']) return _textureCache['tv_box'];
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Corrugated Kraft Cardboard background with subtle fiber specks
  ctx.fillStyle = '#b88655';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#a67443';
  for (let i = 0; i < 400; i++) {
    const rx = Math.random() * 512;
    const ry = Math.random() * 256;
    ctx.fillRect(rx, ry, Math.random() * 3 + 1, 1);
  }

  // Border outline
  ctx.strokeStyle = '#6b401d';
  ctx.lineWidth = 5;
  ctx.strokeRect(14, 14, 484, 228);

  // Television silhouette outline
  ctx.fillStyle = '#292524';
  ctx.fillRect(40, 36, 175, 108);
  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 36, 175, 108);

  // Screen glare diagonal
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(60, 130);
  ctx.lineTo(150, 45);
  ctx.stroke();

  // TV Stand
  ctx.fillStyle = '#57534e';
  ctx.fillRect(115, 144, 25, 16);
  ctx.fillRect(95, 160, 65, 6);

  // TV Branding & Resolution Typography
  ctx.fillStyle = '#1c1917';
  ctx.font = 'bold 26px "Segoe UI", sans-serif';
  ctx.fillText('4K ULTRA HD', 236, 70);
  ctx.font = 'bold 18px "Segoe UI", sans-serif';
  ctx.fillText('OLED CINEMA DISPLAY', 236, 98);
  ctx.font = '14px monospace';
  ctx.fillText('HDR10+ / DOLBY VISION', 236, 122);
  ctx.fillText('MODEL: OLED-65X90J', 236, 142);

  // High-contrast Warning: FRAGILE GLASS
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(40, 180, 175, 46);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('⚠ FRAGILE', 52, 211);
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('HANDLE WITH CARE', 52, 222);

  // Directional Transit Arrows
  ctx.fillStyle = '#1c1917';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText('↑↑', 430, 80);
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('THIS WAY UP', 400, 102);

  // Keep Dry Umbrella Icon & Barcode
  ctx.font = '24px sans-serif';
  ctx.fillText('☂', 440, 145);
  
  // Barcode
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(236, 178, 230, 48);
  ctx.fillStyle = '#111827';
  for (let x = 246; x < 450; x += (Math.random() > 0.4 ? 4 : 2)) {
    ctx.fillRect(x, 184, 2, 36);
  }

  const tex = new THREE.CanvasTexture(canvas);
  _textureCache['tv_box'] = tex;
  return tex;
}

function getFlatpackLabelTexture(productTitle) {
  const cacheKey = 'fp_' + productTitle;
  if (_textureCache[cacheKey]) return _textureCache[cacheKey];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Crisp white industrial logistics label
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 504, 120);

  // Product title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px "Segoe UI", sans-serif';
  ctx.fillText(productTitle.toUpperCase(), 16, 36);

  // Dimensions & Weight badge
  ctx.font = '15px monospace';
  ctx.fillText('ARTICLE: 002.638.50  |  PACK 1/1', 16, 62);
  ctx.fillText('NET WT: 34.5 KG  |  FLATPACK FURNITURE', 16, 84);

  // Heavy 2-person lift symbol
  ctx.fillStyle = '#e11d48';
  ctx.fillRect(16, 94, 180, 24);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('👥 HEAVY 2-PERSON LIFT', 22, 111);

  // Scannable Barcode
  ctx.fillStyle = '#0f172a';
  for (let x = 320; x < 490; x += (Math.random() > 0.4 ? 4 : 2)) {
    ctx.fillRect(x, 24, 2, 60);
  }
  ctx.font = '11px monospace';
  ctx.fillText('8 412589 772104', 350, 100);

  const tex = new THREE.CanvasTexture(canvas);
  _textureCache[cacheKey] = tex;
  return tex;
}

function getTireTreadTexture() {
  if (_textureCache['tire_tread']) return _textureCache['tire_tread'];
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Base vulcanized rubber
  ctx.fillStyle = '#111622';
  ctx.fillRect(0, 0, 512, 128);

  // Micro-texture rubber grain
  ctx.fillStyle = '#1a2233';
  for (let i = 0; i < 1500; i++) {
    const rx = Math.random() * 512;
    const ry = Math.random() * 128;
    ctx.fillRect(rx, ry, Math.random() * 2 + 1, 1);
  }

  // 4 Main Longitudinal Water-Evacuation Channels (Circumferential Aqua-Grooves)
  const channelYs = [26, 48, 80, 102];
  channelYs.forEach(y => {
    // Deep dark channel groove
    ctx.fillStyle = '#05070c';
    ctx.fillRect(0, y - 5, 512, 10);
    // Channel bottom drainage rib
    ctx.fillStyle = '#0a0e17';
    ctx.fillRect(0, y - 2, 512, 4);
    // Beveled edge highlight on groove lips
    ctx.fillStyle = '#222d40';
    ctx.fillRect(0, y - 6, 512, 1);
    ctx.fillRect(0, y + 5, 512, 1);
  });

  // Center continuous stability rib
  ctx.fillStyle = '#1c2538';
  ctx.fillRect(0, 63, 512, 2);

  // Outer Shoulder Siping & Diagonal Tread Blocks
  ctx.strokeStyle = '#05070c';
  ctx.lineWidth = 3.5;
  for (let x = 0; x < 512; x += 16) {
    // Top shoulder angled cuts
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 10, 21);
    ctx.stroke();

    // Bottom shoulder angled cuts
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.lineTo(x + 10, 107);
    ctx.stroke();

    // Intermediate block lateral siping
    ctx.strokeStyle = '#0a0e17';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 6, 26);
    ctx.lineTo(x + 12, 48);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 6, 102);
    ctx.lineTo(x + 12, 80);
    ctx.stroke();
    ctx.strokeStyle = '#05070c';
    ctx.lineWidth = 3.5;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(16, 1);
  _textureCache['tire_tread'] = tex;
  return tex;
}

function getBrakeRotorTexture() {
  if (_textureCache['brake_rotor']) return _textureCache['brake_rotor'];
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const cx = 128, cy = 128;

  // Base metallic disc
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 0, 256, 256);

  // Circular lathe-turned brushed steel grain (concentric rings)
  for (let r = 40; r < 125; r += 1.5) {
    const alpha = 0.12 + Math.random() * 0.18;
    const isDark = Math.random() > 0.45;
    ctx.strokeStyle = isDark ? `rgba(15, 23, 42, ${alpha})` : `rgba(248, 250, 252, ${alpha})`;
    ctx.lineWidth = Math.random() * 1.2 + 0.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Cross-Drilled Rotor Ventilation Holes (8 spiral arms of drilled holes)
  const numArms = 8;
  const holesPerArm = 5;
  ctx.fillStyle = '#0f172a';
  for (let a = 0; a < numArms; a++) {
    const baseAngle = (a * Math.PI * 2) / numArms;
    for (let h = 0; h < holesPerArm; h++) {
      const r = 58 + h * 12.5;
      const angle = baseAngle + (h * 0.14);
      const hx = cx + Math.cos(angle) * r;
      const hy = cy + Math.sin(angle) * r;

      ctx.beginPath();
      ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Chamfered silver hole rim
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(hx, hy, 2.8, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  _textureCache['brake_rotor'] = tex;
  return tex;
}

function getTireSidewallTexture() {
  if (_textureCache['tire_sidewall']) return _textureCache['tire_sidewall'];
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const cx = 128, cy = 128;

  // Dark vulcanized sidewall
  ctx.fillStyle = '#121722';
  ctx.fillRect(0, 0, 256, 256);

  // Concentric radial ribs
  [65, 75, 95, 115, 122].forEach(r => {
    ctx.strokeStyle = '#090e17';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Embossed technical typography along arc
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#2d3748';
  ctx.font = 'bold 9px monospace';
  const text = '225/45 R18 • SPORT CONTACT • RADIAL';
  const radius = 105;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const angle = -Math.PI * 0.75 + (i * 0.08);
    ctx.save();
    ctx.rotate(angle);
    ctx.translate(0, -radius);
    ctx.fillText(char, -3, 0);
    ctx.restore();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  _textureCache['tire_sidewall'] = tex;
  return tex;
}

function getNettingTexture() {
  if (_textureCache['boot_net']) return _textureCache['boot_net'];
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(15, 23, 42, 0.15)';
  ctx.fillRect(0, 0, 64, 64);

  // Diamond cross-hatch elastic cords
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.0;

  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.lineTo(32, 0);
  ctx.lineTo(64, 32);
  ctx.lineTo(32, 64);
  ctx.closePath();
  ctx.stroke();

  // Corner knot nodes
  ctx.fillStyle = '#1e293b';
  [[0, 32], [32, 0], [64, 32], [32, 64]].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 4);
  _textureCache['boot_net'] = tex;
  return tex;
}

// -------------------------------------------------------------
// Procedural Filleted Box Geometry Engine (Eliminates harsh knife edges)
// -------------------------------------------------------------
(function initRoundedBoxGeometry() {
  if (typeof THREE === 'undefined' || THREE.RoundedBoxGeometry) return;

  const _tempNormal = new THREE.Vector3();

  function getUv(faceDirVector, normal, uvAxis, projectionAxis, radius, sideLength) {
    const totArcLength = (2 * Math.PI * radius) / 4;
    const centerLength = Math.max(sideLength - 2 * radius, 0);
    const halfArc = Math.PI / 4;

    _tempNormal.copy(normal);
    _tempNormal[projectionAxis] = 0;
    _tempNormal.normalize();

    const arcUvRatio = (0.5 * totArcLength) / (totArcLength + centerLength);
    const arcAngleRatio = 1.0 - _tempNormal.angleTo(faceDirVector) / halfArc;

    if (Math.sign(_tempNormal[uvAxis]) === 1) {
      return arcAngleRatio * arcUvRatio;
    } else {
      const lenUv = centerLength / (totArcLength + centerLength);
      return lenUv + arcUvRatio + arcUvRatio * (1.0 - arcAngleRatio);
    }
  }

  class RoundedBoxGeometry extends THREE.BoxGeometry {
    constructor(width = 1, height = 1, depth = 1, segments = 2, radius = 0.1) {
      segments = segments * 2 + 1;
      radius = Math.min(width / 2, height / 2, depth / 2, radius);
      super(1, 1, 1, segments, segments, segments);

      if (segments === 1) return;
      const geometry2 = this.toNonIndexed();
      this.index = null;
      this.attributes.position = geometry2.attributes.position;
      this.attributes.normal = geometry2.attributes.normal;
      this.attributes.uv = geometry2.attributes.uv;

      const position = new THREE.Vector3();
      const normal = new THREE.Vector3();
      const box = new THREE.Vector3(width, height, depth).divideScalar(2).subScalar(radius);
      const positions = this.attributes.position.array;
      const normals = this.attributes.normal.array;
      const uvs = this.attributes.uv.array;
      const faceTris = positions.length / 6;
      const faceDirVector = new THREE.Vector3();
      const halfSegmentSize = 0.5 / segments;

      for (let i = 0, j = 0; i < positions.length; i += 3, j += 2) {
        position.fromArray(positions, i);
        normal.copy(position);
        normal.x -= Math.sign(normal.x) * halfSegmentSize;
        normal.y -= Math.sign(normal.y) * halfSegmentSize;
        normal.z -= Math.sign(normal.z) * halfSegmentSize;
        normal.normalize();

        positions[i + 0] = box.x * Math.sign(position.x) + normal.x * radius;
        positions[i + 1] = box.y * Math.sign(position.y) + normal.y * radius;
        positions[i + 2] = box.z * Math.sign(position.z) + normal.z * radius;
        normals[i + 0] = normal.x;
        normals[i + 1] = normal.y;
        normals[i + 2] = normal.z;

        const side = Math.floor(i / faceTris);
        switch (side) {
          case 0: // right
            faceDirVector.set(1, 0, 0);
            uvs[j + 0] = getUv(faceDirVector, normal, 'z', 'y', radius, depth);
            uvs[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'z', radius, height);
            break;
          case 1: // left
            faceDirVector.set(-1, 0, 0);
            uvs[j + 0] = 1.0 - getUv(faceDirVector, normal, 'z', 'y', radius, depth);
            uvs[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'z', radius, height);
            break;
          case 2: // top
            faceDirVector.set(0, 1, 0);
            uvs[j + 0] = 1.0 - getUv(faceDirVector, normal, 'x', 'z', radius, width);
            uvs[j + 1] = getUv(faceDirVector, normal, 'z', 'x', radius, depth);
            break;
          case 3: // bottom
            faceDirVector.set(0, -1, 0);
            uvs[j + 0] = 1.0 - getUv(faceDirVector, normal, 'x', 'z', radius, width);
            uvs[j + 1] = 1.0 - getUv(faceDirVector, normal, 'z', 'x', radius, depth);
            break;
          case 4: // front
            faceDirVector.set(0, 0, 1);
            uvs[j + 0] = 1.0 - getUv(faceDirVector, normal, 'x', 'y', radius, width);
            uvs[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'x', radius, height);
            break;
          case 5: // back
            faceDirVector.set(0, 0, -1);
            uvs[j + 0] = getUv(faceDirVector, normal, 'x', 'y', radius, width);
            uvs[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'x', radius, height);
            break;
        }
      }
    }
  }

  THREE.RoundedBoxGeometry = RoundedBoxGeometry;
})();

function createSmoothBoxGeo(w, h, d, radius = 2.0, segments = 2) {
  const maxR = Math.min(w, h, d) * 0.22;
  const r = Math.min(radius, maxR);
  if (r <= 0.4 || typeof THREE === 'undefined' || !THREE.RoundedBoxGeometry) {
    return new THREE.BoxGeometry(w, h, d);
  }
  return new THREE.RoundedBoxGeometry(w, h, d, segments, r);
}

function create3DSuitcase(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const geo = createSmoothBoxGeo(l, h * 0.94, w, 2.6, 2);
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.28,
    metalness: 0.16,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10
  });
  const shell = new THREE.Mesh(geo, mat);
  group.add(shell);

  // Hard-shell horizontal aerodynamic ribs (3 embossed accent strips front & back)
  const ribMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(edgeColor), roughness: 0.4, metalness: 0.3 });
  [-h * 0.24, 0, h * 0.24].forEach(py => {
    const rib = new THREE.Mesh(createSmoothBoxGeo(l * 0.84, 1.2, w + 0.6, 0.5, 1), ribMat);
    rib.position.set(0, py, 0);
    group.add(rib);
  });

  // TSA perimeter zipper seam band
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });
  const seamMesh = new THREE.Mesh(new THREE.BoxGeometry(l + 0.4, h * 0.94 + 0.4, 0.9), seamMat);
  group.add(seamMesh);

  // Molded corner bumper protectors (4 top corners)
  const bumperMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
  const bSize = Math.min(9, l * 0.18, w * 0.18, h * 0.18);
  const bGeo = createSmoothBoxGeo(bSize, bSize, bSize, 1.4, 2);
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => {
    const bmp = new THREE.Mesh(bGeo, bumperMat);
    bmp.position.set(sx * ((l / 2) - (bSize / 2) + 0.1), (h * 0.47) - (bSize / 2), sz * ((w / 2) - (bSize / 2) + 0.1));
    group.add(bmp);
  });

  // Telescoping Trolley Handle (Dual chrome aluminum vertical tubes + top grip bar)
  const railGeo = new THREE.CylinderGeometry(0.7, 0.7, h * 0.95, 8);
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });
  const railSpacing = Math.min(18, l * 0.32);
  [-railSpacing / 2, railSpacing / 2].forEach(px => {
    const rail = new THREE.Mesh(railGeo, chromeMat);
    rail.position.set(px, 0, -(w / 2) + 1.2);
    group.add(rail);
  });

  const trolleyHandleGeo = createSmoothBoxGeo(railSpacing + 2.5, 2.4, 3.6, 0.8, 1);
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
  const trolleyHandle = new THREE.Mesh(trolleyHandleGeo, handleMat);
  trolleyHandle.position.set(0, (h / 2) + 1.6, -(w / 2) + 1.2);
  group.add(trolleyHandle);

  // Top carry handle
  const topHandle = new THREE.Mesh(createSmoothBoxGeo(Math.min(16, l * 0.28), 2.0, 3.0, 0.8, 1), handleMat);
  topHandle.position.set(0, (h / 2) + 1.3, 0);
  group.add(topHandle);

  // 4x 360-degree dual-wheel spinner castors at bottom corners
  const wheelGeo = new THREE.CylinderGeometry(2.4, 2.4, 1.4, 14);
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => {
    const wh = new THREE.Mesh(wheelGeo, rubberMat);
    wh.rotation.z = Math.PI / 2;
    wh.position.set(sx * ((l / 2) - 4.5), -(h / 2) + 2.4, sz * ((w / 2) - 4.5));
    group.add(wh);
  });

  return group;
}

function create3DStroller(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.2 });

  // Main folded oval chassis tubing
  const frameMainGeo = new THREE.BoxGeometry(l * 0.88, 3.2, w * 0.82);
  const frameMain = new THREE.Mesh(frameMainGeo, tubeMat);
  frameMain.position.set(0, -h * 0.12, 0);
  group.add(frameMain);

  // Inclined upright push handlebar tubes
  const armLen = Math.sqrt(l * l * 0.35 + h * h * 0.4);
  const armGeo = new THREE.CylinderGeometry(1.2, 1.2, armLen, 8);
  [-w * 0.38, w * 0.38].forEach(pz => {
    const arm = new THREE.Mesh(armGeo, tubeMat);
    arm.rotation.z = -0.55;
    arm.position.set(l * 0.1, h * 0.1, pz);
    group.add(arm);
  });

  // Soft-grip horizontal push handlebar
  const barGeo = new THREE.CylinderGeometry(1.6, 1.6, w * 0.82, 12);
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
  const bar = new THREE.Mesh(barGeo, gripMat);
  bar.rotation.x = Math.PI / 2;
  bar.position.set(l * 0.36, (h / 2) - 3, 0);
  group.add(bar);

  // Folded Sun Canopy Hood & Fabric Bassinet
  const fabricGeo = createSmoothBoxGeo(l * 0.52, h * 0.36, w * 0.74, 1.8, 2);
  const fabricMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), roughness: 0.55, metalness: 0.1 });
  const fabric = new THREE.Mesh(fabricGeo, fabricMat);
  fabric.position.set(-l * 0.08, h * 0.08, 0);
  group.add(fabric);

  // Large rear spoke wheels & front swivel castors
  const rWheelGeo = new THREE.CylinderGeometry(Math.min(7.5, h * 0.26), Math.min(7.5, h * 0.26), 2.8, 16);
  const fWheelGeo = new THREE.CylinderGeometry(Math.min(4.8, h * 0.18), Math.min(4.8, h * 0.18), 2.2, 16);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });

  // Rear wheels
  [-w * 0.44, w * 0.44].forEach(pz => {
    const wh = new THREE.Mesh(rWheelGeo, wheelMat);
    wh.rotation.x = Math.PI / 2;
    wh.position.set(-l * 0.36, -(h / 2) + Math.min(7.5, h * 0.26), pz);
    group.add(wh);
  });

  // Front dual castors
  [-w * 0.36, w * 0.36].forEach(pz => {
    const wh = new THREE.Mesh(fWheelGeo, wheelMat);
    wh.rotation.x = Math.PI / 2;
    wh.position.set(l * 0.36, -(h / 2) + Math.min(4.8, h * 0.18), pz);
    group.add(wh);
  });

  return group;
}

function create3DBicycle(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const frameMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    metalness: 0.85,
    roughness: 0.22,
    clearcoat: 0.95,
    clearcoatRoughness: 0.05
  });
  const darkCompMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.12 });

  const wheelRadius = Math.min(32, h * 0.34);
  const wheelDist = l * 0.68;

  // Front & Rear Spoked Wheels with Rubber Tyres and Disc Brakes
  const tyreMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.88,
    bumpMap: getTireTreadTexture(),
    bumpScale: 0.40
  });
  [-wheelDist / 2, wheelDist / 2].forEach(px => {
    // Outer rubber tyre
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius, 1.8, 8, 30), tyreMat);
    tyre.position.set(px, -(h / 2) + wheelRadius, 0);
    group.add(tyre);

    // Inner alloy rim
    const rim = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius * 0.92, 0.9, 6, 24), chromeMat);
    rim.position.set(px, -(h / 2) + wheelRadius, 0);
    group.add(rim);

    // Center hub axle
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 5.0, 10), darkCompMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.set(px, -(h / 2) + wheelRadius, 0);
    group.add(hub);

    // Disc Brake Rotor (Stainless steel cross-drilled disc)
    const bikeRotor = new THREE.Mesh(new THREE.CylinderGeometry(wheelRadius * 0.35, wheelRadius * 0.35, 0.4, 20), chromeMat);
    bikeRotor.rotation.x = Math.PI / 2;
    bikeRotor.position.set(px, -(h / 2) + wheelRadius, 1.6);
    group.add(bikeRotor);

    // Radial spokes
    for (let a = 0; a < Math.PI; a += Math.PI / 3) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, wheelRadius * 1.8, 4), chromeMat);
      spoke.rotation.z = a;
      spoke.position.set(px, -(h / 2) + wheelRadius, 0);
      group.add(spoke);
    }
  });

  // Diamond Bicycle Frame Tubes
  const bbX = -l * 0.04;
  const bbY = -(h / 2) + wheelRadius + 2;
  const seatPostTopX = -l * 0.12;
  const seatPostTopY = (h * 0.22);
  const headTubeX = l * 0.26;
  const headTubeY = (h * 0.28);

  const makeTube = (p1, p2, radius = 1.3) => {
    const v1 = new THREE.Vector3(p1[0], p1[1], 0);
    const v2 = new THREE.Vector3(p2[0], p2[1], 0);
    const dist = v1.distanceTo(v2);
    const tubeGeo = new THREE.CylinderGeometry(radius, radius, dist, 8);
    const tube = new THREE.Mesh(tubeGeo, frameMat);
    tube.position.copy(v1.clone().add(v2).multiplyScalar(0.5));
    tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
    group.add(tube);
  };

  // Seat tube, Down tube, Top tube, Chainstays, Seatstays
  makeTube([bbX, bbY], [seatPostTopX, seatPostTopY], 1.5);
  makeTube([bbX, bbY], [headTubeX, headTubeY], 1.6);
  makeTube([seatPostTopX, seatPostTopY], [headTubeX, headTubeY], 1.4);
  makeTube([bbX, bbY], [-wheelDist / 2, -(h / 2) + wheelRadius], 1.2);
  makeTube([seatPostTopX, seatPostTopY], [-wheelDist / 2, -(h / 2) + wheelRadius], 1.2);
  // Front fork
  makeTube([headTubeX, headTubeY], [wheelDist / 2, -(h / 2) + wheelRadius], 1.4);

  // Aerodynamic Sports Hydration Bottle & Cage on Down Tube
  const bottleMat = new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.25, clearcoat: 0.6 });
  const bottleMidX = (bbX + headTubeX) / 2 - 2;
  const bottleMidY = (bbY + headTubeY) / 2 + 3.5;
  const dtAngle = Math.atan2(headTubeY - bbY, headTubeX - bbX);

  const bottleGroup = new THREE.Group();
  bottleGroup.position.set(bottleMidX, bottleMidY, 0);
  bottleGroup.rotation.z = dtAngle;

  const bottleMesh = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 11, 16), bottleMat);
  bottleMesh.rotation.z = Math.PI / 2;
  bottleGroup.add(bottleMesh);

  const bottleCap = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.8, 2.0, 14), darkCompMat);
  bottleCap.rotation.z = Math.PI / 2;
  bottleCap.position.set(6.2, 0, 0);
  bottleGroup.add(bottleCap);
  group.add(bottleGroup);

  // Handlebars & Grips
  const barGeo = new THREE.CylinderGeometry(1.2, 1.2, Math.min(w * 0.88, 62), 10);
  const bar = new THREE.Mesh(barGeo, darkCompMat);
  bar.rotation.x = Math.PI / 2;
  bar.position.set(headTubeX + 2, headTubeY + 8, 0);
  group.add(bar);

  // Alloy Brake Levers
  [-16, 16].forEach(bz => {
    const leverGeo = new THREE.BoxGeometry(4.0, 0.6, 1.2);
    const lever = new THREE.Mesh(leverGeo, chromeMat);
    lever.position.set(headTubeX + 4.5, headTubeY + 7.5, bz);
    lever.rotation.z = -0.3;
    group.add(lever);
  });

  // Aerodynamic Sport Saddle
  const saddleGeo = createSmoothBoxGeo(22, 4.5, 9, 1.2, 1);
  const saddle = new THREE.Mesh(saddleGeo, darkCompMat);
  saddle.position.set(seatPostTopX - 4, seatPostTopY + 7, 0);
  group.add(saddle);

  // Crankset & Pedals
  const chainring = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 1.0, 16), darkCompMat);
  chainring.rotation.x = Math.PI / 2;
  chainring.position.set(bbX, bbY, 2.5);
  group.add(chainring);

  const pedalGeo = createSmoothBoxGeo(6, 2, 7, 0.4, 1);
  const pedalL = new THREE.Mesh(pedalGeo, darkCompMat);
  pedalL.position.set(bbX + 8, bbY, -8);
  const pedalR = new THREE.Mesh(pedalGeo, darkCompMat);
  pedalR.position.set(bbX - 8, bbY, 8);
  group.add(pedalL, pedalR);

  return group;
}

function create3DTVBox(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const boxGeo = createSmoothBoxGeo(l, h, w, 1.0, 1);
  const boxMat = new THREE.MeshPhysicalMaterial({
    color: 0xc29b68, // Authentic corrugated kraft cardboard
    roughness: 0.85,
    metalness: 0.05
  });
  const mainBox = new THREE.Mesh(boxGeo, boxMat);
  group.add(mainBox);

  // Prominent Graphic Decal Panels (4K OLED / Fragile / Specs / Arrows)
  const tex = getTVBoxTexture();
  if (h <= w && h <= l) {
    // Laying flat: top face (+Y) is the primary 16:9 screen face!
    const decalGeo = new THREE.PlaneGeometry(l * 0.88, w * 0.84);
    const decalMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95 });
    const decalTop = new THREE.Mesh(decalGeo, decalMat);
    decalTop.rotation.x = -Math.PI / 2;
    decalTop.position.set(0, (h / 2) + 0.12, 0);
    group.add(decalTop);
  } else {
    // Standing upright: front and back faces (+-Z) are the large screen faces!
    const decalGeo = new THREE.PlaneGeometry(l * 0.88, h * 0.84);
    const decalMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95 });

    const decalFront = new THREE.Mesh(decalGeo, decalMat);
    decalFront.position.set(0, 0, (w / 2) + 0.12);
    group.add(decalFront);

    const decalBack = new THREE.Mesh(decalGeo, decalMat);
    decalBack.rotation.y = Math.PI;
    decalBack.position.set(0, 0, -(w / 2) - 0.12);
    group.add(decalBack);
  }

  // Heavy-duty brown packaging tape along seams
  const tapeMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.4 });
  const seamTape = new THREE.Mesh(new THREE.BoxGeometry(l + 0.2, 0.4, Math.min(8, w * 0.25)), tapeMat);
  seamTape.position.set(0, (h / 2) + 0.15, (w / 2) - Math.min(4, w * 0.12));
  group.add(seamTape);

  // Recessed hand grip carry cutouts on narrow ends
  const handleCutoutMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.9 });
  const hGripGeo = new THREE.BoxGeometry(0.8, 5.0, Math.min(12, w * 0.5));
  [-l / 2 - 0.1, l / 2 + 0.1].forEach(px => {
    const grip = new THREE.Mesh(hGripGeo, handleCutoutMat);
    grip.position.set(px, 0, 0);
    group.add(grip);
  });

  return group;
}

function create3DWasher(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  
  // Appliance cubic cabinet in gloss enamel white
  const cabinetGeo = createSmoothBoxGeo(l, h * 0.96, w, 1.6, 2);
  const cabinetMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.18,
    metalness: 0.12,
    clearcoat: 0.90,
    clearcoatRoughness: 0.10
  });
  const cabinet = new THREE.Mesh(cabinetGeo, cabinetMat);
  cabinet.position.set(0, h * 0.02, 0);
  group.add(cabinet);

  // Circular Porthole Drum Door (Front face, +X)
  const doorRadius = Math.min(22, w * 0.36, h * 0.34);
  const doorGeo = new THREE.CylinderGeometry(doorRadius, doorRadius, 2.5, 24);
  const chromeDoorMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.2 });
  const doorRim = new THREE.Mesh(doorGeo, chromeDoorMat);
  doorRim.rotation.z = Math.PI / 2;
  doorRim.position.set((l / 2) + 1.2, -h * 0.04, 0);
  group.add(doorRim);

  // Tinted Glass Porthole Window with interior drum shadow
  const glassGeo = new THREE.CylinderGeometry(doorRadius * 0.78, doorRadius * 0.78, 2.8, 20);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    metalness: 0.4,
    roughness: 0.1,
    transparent: true,
    opacity: 0.88,
    clearcoat: 1.0
  });
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.rotation.z = Math.PI / 2;
  glass.position.set((l / 2) + 1.2, -h * 0.04, 0);
  group.add(glass);

  // Door status accent ring (glows green/amber/red based on fitment)
  const statusRingGeo = new THREE.TorusGeometry(doorRadius + 0.6, 0.6, 8, 24);
  const statusRingMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color) });
  const statusRing = new THREE.Mesh(statusRingGeo, statusRingMat);
  statusRing.rotation.y = Math.PI / 2;
  statusRing.position.set((l / 2) + 1.3, -h * 0.04, 0);
  group.add(statusRing);

  // Control Fascia Panel (Top front)
  const fasciaY = (h * 0.36);
  // Detergent drawer (Left side)
  const drawerGeo = new THREE.BoxGeometry(1.6, 9, w * 0.28);
  const drawerMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 });
  const drawer = new THREE.Mesh(drawerGeo, drawerMat);
  drawer.position.set((l / 2) + 0.8, fasciaY, -w * 0.3);
  group.add(drawer);

  // Rotary cycle program dial (Center)
  const knobGeo = new THREE.CylinderGeometry(3.6, 3.6, 2.0, 16);
  const knobMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.3 });
  const knob = new THREE.Mesh(knobGeo, knobMat);
  knob.rotation.z = Math.PI / 2;
  knob.position.set((l / 2) + 1.1, fasciaY, 0);
  group.add(knob);

  // Digital LED Display Screen (Right side)
  const screenGeo = new THREE.BoxGeometry(1.4, 7, w * 0.32);
  const screenMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set((l / 2) + 0.8, fasciaY, w * 0.28);
  group.add(screen);

  // Base service plinth & leveling feet
  const feetMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.9 });
  const footGeo = new THREE.CylinderGeometry(2.0, 2.0, 1.8, 10);
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => {
    const foot = new THREE.Mesh(footGeo, feetMat);
    foot.position.set(sx * ((l / 2) - 4), -(h / 2) + 0.9, sz * ((w / 2) - 4));
    group.add(foot);
  });

  return group;
}

function create3DFlatpack(l, w, h, color, edgeColor, labelTitle = 'IKEA Billy Bookcase') {
  const group = new THREE.Group();
  const geo = createSmoothBoxGeo(l, h, w, 0.8, 1);
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color || '#78350f'),
    roughness: 0.8,
    metalness: 0.05
  });
  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);

  // Logistics barcode shipping manifest label on top face
  const tex = getFlatpackLabelTexture(labelTitle);
  const labelGeo = new THREE.PlaneGeometry(Math.min(70, l * 0.55), Math.min(22, w * 0.75));
  const labelMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95 });
  const label = new THREE.Mesh(labelGeo, labelMat);
  label.rotation.x = -Math.PI / 2;
  label.position.set(0, (h / 2) + 0.12, 0);
  group.add(label);

  // Reinforced packing tape band
  const tapeGeo = new THREE.PlaneGeometry(l + 0.2, Math.min(7, w * 0.35));
  const tapeMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.4 });
  const tape = new THREE.Mesh(tapeGeo, tapeMat);
  tape.rotation.x = -Math.PI / 2;
  tape.position.set(0, (h / 2) + 0.08, 0);
  group.add(tape);

  return group;
}

function create3DGolfBag(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const radius = Math.min(w, h) / 2;
  const bagLen = l * 0.76;

  // Stand bag nylon/leather body (smooth cylinder without wireframe creases)
  const bodyGeo = new THREE.CylinderGeometry(radius * 0.88, radius, bagLen, 24);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.45,
    metalness: 0.15,
    clearcoat: 0.5
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.rotation.z = Math.PI / 2;
  group.add(bodyMesh);

  // Top molded club divider collar
  const collarGeo = new THREE.CylinderGeometry(radius * 0.92, radius * 0.88, 4, 20);
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
  const collar = new THREE.Mesh(collarGeo, darkMat);
  collar.rotation.z = Math.PI / 2;
  collar.position.set((bagLen / 2) + 2, 0, 0);
  group.add(collar);

  // Golf clubs with graphite shafts and protective driver headcovers
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });
  const driverCoverMat = new THREE.MeshPhysicalMaterial({ color: 0xdc2626, roughness: 0.3, clearcoat: 0.6 });
  const woodCoverMat = new THREE.MeshPhysicalMaterial({ color: 0x2563eb, roughness: 0.3, clearcoat: 0.6 });

  // 1x Big Driver with Red Headcover
  const driverHead = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.45, 14, 12), driverCoverMat);
  driverHead.scale.set(1.4, 0.9, 0.9);
  driverHead.position.set((l / 2) - 4, 2, 0);
  group.add(driverHead);

  // 2x Fairway Woods with Blue Covers
  const wood1 = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.34, 12, 10), woodCoverMat);
  wood1.position.set((l / 2) - 9, -radius * 0.3, radius * 0.28);
  const wood2 = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.34, 12, 10), woodCoverMat);
  wood2.position.set((l / 2) - 9, -radius * 0.3, -radius * 0.28);
  group.add(wood1, wood2);

  // 3x Iron Club Heads
  [-radius * 0.3, 0, radius * 0.3].forEach(pz => {
    const iron = new THREE.Mesh(createSmoothBoxGeo(4.5, 2.2, 1.2, 0.4, 1), chromeMat);
    iron.position.set((l / 2) - 12, radius * 0.3, pz);
    group.add(iron);
  });

  // Dual side accessory zip pockets
  const pocketGeo = createSmoothBoxGeo(bagLen * 0.5, radius * 0.8, radius * 0.5, 0.8, 1);
  const pocket1 = new THREE.Mesh(pocketGeo, darkMat);
  pocket1.position.set(-2, radius * 0.65, 0);
  group.add(pocket1);

  // Padded shoulder sling strap
  const strapGeo = new THREE.TorusGeometry(radius * 1.3, 1.2, 8, 20, Math.PI);
  const strap = new THREE.Mesh(strapGeo, darkMat);
  strap.rotation.z = Math.PI / 2;
  strap.position.set(0, -radius * 0.7, 0);
  group.add(strap);

  return group;
}

function create3DCooler(l, w, h, lidColor) {
  const group = new THREE.Group();
  const bodyGeo = createSmoothBoxGeo(l, h * 0.82, w, 2.2, 2);
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.25, clearcoat: 0.8 });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.set(0, -(h * 0.09), 0);
  group.add(body);

  const lidGeo = createSmoothBoxGeo(l + 1.8, h * 0.18, w + 1.8, 1.4, 2);
  const lidMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(lidColor), roughness: 0.22, clearcoat: 0.85 });
  const lid = new THREE.Mesh(lidGeo, lidMat);
  const lidY = (h / 2) - (h * 0.09);
  lid.position.set(0, lidY, 0);
  group.add(lid);

  // 2 Molded Beverage Cup Holders on Lid
  const darkRecessMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
  [-l * 0.22, l * 0.22].forEach(px => {
    const cupRecess = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.0, 1.4, 16), darkRecessMat);
    cupRecess.position.set(px, lidY + (h * 0.09) - 0.4, 0);
    group.add(cupRecess);
  });

  // Front Heavy-Duty Rubber T-Latches
  const latchMat = new THREE.MeshStandardMaterial({ color: 0x090e17, roughness: 0.8 });
  [-l * 0.25, l * 0.25].forEach(px => {
    const tLatchGeo = createSmoothBoxGeo(2.6, 4.5, 1.4, 0.5, 1);
    const tLatch = new THREE.Mesh(tLatchGeo, latchMat);
    tLatch.position.set(px, lidY - 1.8, (w / 2) + 1.2);
    group.add(tLatch);
  });

  // Side Pivot Carry Handles
  [-1, 1].forEach(side => {
    const handleGeo = createSmoothBoxGeo(2.2, 3.6, Math.min(16, w * 0.38), 0.8, 1);
    const handleMesh = new THREE.Mesh(handleGeo, latchMat);
    handleMesh.position.set(side * ((l / 2) + 1.4), -(h * 0.08), 0);
    group.add(handleMesh);
  });

  // Threaded Drain Plug with Cap (Left side base)
  const drainGeo = new THREE.CylinderGeometry(1.6, 1.6, 1.8, 14);
  const drain = new THREE.Mesh(drainGeo, latchMat);
  drain.rotation.z = Math.PI / 2;
  drain.position.set(-(l / 2) - 0.8, -(h / 2) + 2.5, (w / 2) - 4);
  group.add(drain);

  return group;
}

function create3DDuffel(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const r = Math.min(w, h) / 2;
  const bagLen = l * 0.92;

  // Sculpted Rounded Duffel Body in durable ballistic nylon
  const bodyGeo = createSmoothBoxGeo(bagLen, h * 0.86, w * 0.88, r * 0.55, 2);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.62,
    metalness: 0.12,
    clearcoat: 0.25
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  group.add(body);

  // Reinforced Ballistic Nylon End Caps
  const endCapMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 });
  [-bagLen / 2 + 1.2, bagLen / 2 - 1.2].forEach(px => {
    const capGeo = createSmoothBoxGeo(2.4, h * 0.88, w * 0.90, r * 0.50, 1);
    const cap = new THREE.Mesh(capGeo, endCapMat);
    cap.position.set(px, 0, 0);
    group.add(cap);
  });

  // Longitudinal Dual Zipper Storm Flap across top
  const zipMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 });
  const zipTrack = new THREE.Mesh(createSmoothBoxGeo(bagLen * 0.78, 0.8, 2.2, 0.3, 1), zipMat);
  zipTrack.position.set(0, (h * 0.43) + 0.2, 0);
  group.add(zipTrack);

  // Twin Chrome Zipper Pulls
  const pullMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.92, roughness: 0.15 });
  [-3.0, 3.0].forEach(px => {
    const pull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.4, 3.0), pullMat);
    pull.position.set(px, (h * 0.43) + 0.6, 0);
    group.add(pull);
  });

  // Heavy-Duty Wrap-Around Webbing Straps (Front & Rear underbelly cradles)
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x090e17, roughness: 0.85 });
  [-bagLen * 0.24, bagLen * 0.24].forEach(px => {
    const strapRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.94, 1.2, 8, 24), strapMat);
    strapRing.rotation.y = Math.PI / 2;
    strapRing.position.set(px, 0, 0);
    group.add(strapRing);
  });

  // Top Padded Dual Carry Handle with Hook-and-Loop Velcro Wrap
  const handleLoopGeo = new THREE.TorusGeometry(bagLen * 0.26, 1.4, 8, 24, Math.PI);
  const handleLoop = new THREE.Mesh(handleLoopGeo, strapMat);
  handleLoop.position.set(0, (h * 0.43) + 1.0, 0);
  group.add(handleLoop);

  const velcroWrapGeo = createSmoothBoxGeo(10.0, 3.2, 4.2, 1.0, 1);
  const velcroWrap = new THREE.Mesh(velcroWrapGeo, endCapMat);
  velcroWrap.position.set(0, (h * 0.43) + (bagLen * 0.26) + 0.8, 0);
  group.add(velcroWrap);

  // Exterior Front Zipper Utility Pocket
  const pocketGeo = createSmoothBoxGeo(bagLen * 0.46, h * 0.42, 2.4, 0.8, 1);
  const pocket = new THREE.Mesh(pocketGeo, endCapMat);
  pocket.position.set(0, -h * 0.05, (w * 0.44) + 0.8);
  group.add(pocket);

  return group;
}

function create3DDogCrate(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.3 });
  const trayMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.7 });

  // Black composite plastic bottom leak-proof tray
  const trayGeo = createSmoothBoxGeo(l, 3.5, w, 0.8, 1);
  const tray = new THREE.Mesh(trayGeo, trayMat);
  tray.position.set(0, -(h / 2) + 1.75, 0);
  group.add(tray);

  // Cozy Plush Fleece Pet Bedding Mat inside the tray
  const fleeceMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.95 });
  const fleeceBedGeo = createSmoothBoxGeo(l - 3.5, 2.2, w - 3.5, 1.0, 1);
  const fleeceBed = new THREE.Mesh(fleeceBedGeo, fleeceMat);
  fleeceBed.position.set(0, -(h / 2) + 3.2, 0);
  group.add(fleeceBed);

  // Outer wire crate bounding frame (authentic dark steel wire)
  const cageGeo = new THREE.BoxGeometry(l - 1, h - 3, w - 1);
  const cageEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(cageGeo),
    new THREE.LineBasicMaterial({ color: 0x334155, linewidth: 2 })
  );
  cageEdges.position.set(0, 1.5, 0);
  group.add(cageEdges);

  // Interior Wire Grid Lines (horizontal & vertical bars)
  const numXBars = Math.max(3, Math.floor(l / 14));
  for (let i = 1; i < numXBars; i++) {
    const px = -(l / 2) + (i * (l / numXBars));
    const vBar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, h - 4, 4), wireMat);
    vBar.position.set(px, 1.5, (w / 2) - 0.5);
    group.add(vBar);

    const vBarBack = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, h - 4, 4), wireMat);
    vBarBack.position.set(px, 1.5, -(w / 2) + 0.5);
    group.add(vBarBack);
  }

  // Front Door Sliding Bolt Safety Latches
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.15 });
  [-h * 0.18, h * 0.18].forEach(py => {
    const latchGeo = new THREE.CylinderGeometry(0.55, 0.55, 4.2, 8);
    const latch = new THREE.Mesh(latchGeo, chromeMat);
    latch.rotation.z = Math.PI / 2;
    latch.position.set(l * 0.14, py + 1.5, (w / 2) + 0.2);
    group.add(latch);

    const handleGeo = new THREE.BoxGeometry(1.2, 2.2, 0.8);
    const handle = new THREE.Mesh(handleGeo, chromeMat);
    handle.position.set(l * 0.18, py + 1.5, (w / 2) + 0.4);
    group.add(handle);
  });

  // Top carry handle
  const topHandleGeo = createSmoothBoxGeo(Math.min(14, l * 0.3), 1.5, 3.5, 0.5, 1);
  const topHandle = new THREE.Mesh(topHandleGeo, wireMat);
  topHandle.position.set(0, (h / 2) + 1.2, 0);
  group.add(topHandle);

  return group;
}

function create3DGenericCargoCase(l, w, h, color, edgeColor) {
  const group = new THREE.Group();
  const geo = createSmoothBoxGeo(l, h, w, 2.0, 2);
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: 0.30,
    metalness: 0.22,
    clearcoat: 0.80,
    clearcoatRoughness: 0.12
  });
  const shell = new THREE.Mesh(geo, mat);
  group.add(shell);

  // Heavy-duty flight case ball corner bumpers (all 8 corners)
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.15 });
  const cSize = Math.min(7, l * 0.12, w * 0.12, h * 0.12);
  const cGeo = createSmoothBoxGeo(cSize, cSize, cSize, 1.2, 2);
  [[-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1], [1, -1, -1], [1, -1, 1], [1, 1, -1], [1, 1, 1]].forEach(([sx, sy, sz]) => {
    const cap = new THREE.Mesh(cGeo, chromeMat);
    cap.position.set(sx * ((l / 2) - (cSize / 2) + 0.1), sy * ((h / 2) - (cSize / 2) + 0.1), sz * ((w / 2) - (cSize / 2) + 0.1));
    group.add(cap);
  });

  // Dual spring-loaded side flip handles
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
  const handleGeo = new THREE.BoxGeometry(1.6, 3.0, Math.min(15, w * 0.35));
  [-l / 2 - 0.8, l / 2 + 0.8].forEach(px => {
    const hMesh = new THREE.Mesh(handleGeo, handleMat);
    hMesh.position.set(px, 0, 0);
    group.add(hMesh);
  });

  return group;
}

function createCargoItem3D(rot, presetName, boxColor, edgeColor) {
  const pName = (presetName || '').toLowerCase();
  const l = rot.l, w = rot.w, h = rot.h;

  if (pName.includes('bike') || pName.includes('bicycle')) {
    return create3DBicycle(l, w, h, boxColor, edgeColor);
  } else if (pName.includes('tv')) {
    return create3DTVBox(l, w, h, boxColor, edgeColor);
  } else if (pName.includes('wash') || pName.includes('dryer') || pName.includes('appliance')) {
    return create3DWasher(l, w, h, boxColor, edgeColor);
  } else if (pName.includes('stroller') || pName.includes('pram')) {
    return create3DStroller(l, w, h, boxColor, edgeColor);
  } else if (pName.includes('golf')) {
    return create3DGolfBag(l, w, h, boxColor, edgeColor);
  } else if (pName.includes('dog') || pName.includes('crate') || pName.includes('pet')) {
    return create3DDogCrate(l, w, h, boxColor, edgeColor);
  } else if (pName.includes('ikea') || pName.includes('bookcase') || pName.includes('kallax') || pName.includes('flat-pack') || pName.includes('desk')) {
    return create3DFlatpack(l, w, h, boxColor, edgeColor, presetName || 'IKEA Flatpack');
  } else if (pName.includes('suitcase') || pName.includes('luggage') || pName.includes('cabin') || pName.includes('bag')) {
    return create3DSuitcase(l, w, h, boxColor, edgeColor);
  } else {
    // Dimension heuristics for custom inputs
    if (l >= 120 && h >= 65 && w <= 25) {
      return create3DTVBox(l, w, h, boxColor, edgeColor);
    } else if (w >= 50 && h >= 75 && l >= 50 && Math.abs(l - w) <= 15) {
      return create3DWasher(l, w, h, boxColor, edgeColor);
    } else if (l >= 150 && w <= 45 && h <= 30) {
      return create3DFlatpack(l, w, h, boxColor, edgeColor, 'Custom Flatpack');
    } else if (l >= 50 && l <= 90 && w >= 35 && w <= 60 && h >= 20 && h <= 40) {
      return create3DSuitcase(l, w, h, boxColor, edgeColor);
    } else {
      return create3DGenericCargoCase(l, w, h, boxColor, edgeColor);
    }
  }
}

/**
 * Will It Fit In The Boot?
 * Pure client-side spatial rotation, 4-gate constraint, dual angled solver,
 * interactive Three.js 3D Studio, and CAD 2D blueprints.
 */

const BASE_PATH = (document.documentElement && document.documentElement.dataset && document.documentElement.dataset.base) || '';
const DATA_VERSION = ((document.querySelector('meta[name="wib-data-version"]') || {}).content) || '1';
const MODEL_VERSION = ((document.querySelector('meta[name="wib-model-version"]') || {}).content) || '3';

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeSearchText(str) {
  return String(str == null ? '' : str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function debounce(fn, ms = 120) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

function trackEvent(name, props = {}) {
  try {
    window.__wibTelemetry = window.__wibTelemetry || [];
    window.__wibTelemetry.push({ name, props, ts: Date.now() });
    if (window.__wibTelemetry.length > 50) window.__wibTelemetry.shift();
    if (typeof window.plausible === 'function') window.plausible(name, { props });
    if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, props);
    if (typeof window.gtag === 'function') window.gtag('event', name, props);
  } catch (e) { /* telemetry must never break UX */ }
}

const defaultCars = [
  {
    id: "vw-golf-mk8",
    name: "Volkswagen Golf (Mk8, 2020+)",
    make: "Volkswagen",
    model: "Golf",
    generation: "Mk8",
    years: "2020+",
    brand_style: "vw",
    aliases: ["VW Golf", "Golf 8", "Golf Mk8"],
    body_type: "hatchback",
    overall_length: 428,
    overall_width: 179,
    overall_height: 145,
    wheelbase: 263,
    floor_length_seats_folded: 149,
    floor_length_seats_up: 77,
    wheel_arch_width: 100,
    roof_height: 71,
    aperture_width: 102,
    aperture_height: 67,
    rake_angle_deg: 29.4
  }
];

let vehicles = [];
let selectedCar = null;
let lastFitResult = null;
let currentSolverOutcome = null; // Comprehensive solver result across all modes
let activeAngleMode = 'auto'; // 'auto' | 'flat' | 'pitch' | 'yaw' | 'roll' | 'ingress'
let manualAngleSliderValue = null; // null: use solver recommended angle, number: user override
let isIngressSimulating = false; // Animated loading in progress
let ingressSimProgress = 0; // 0 to 1
let cargoSimulationBaseGroup = null; // Container for animated simulation mesh
let xRayMode = 1.0; // 1.0 (Solid Showroom Paint) or 0.70 (Sleek Cutaway)
let isTailgateOpen = true;
let currentTailgateAngle = 1.08;
let targetTailgateAngle = 1.08;
let tailgatePivot = null;
let hatchParcelShelfGroup = null;
let tailgateGasStruts = [];

// DOM Elements
const cargoLengthInput = document.getElementById('cargo-length');
const cargoWidthInput = document.getElementById('cargo-width');
const cargoHeightInput = document.getElementById('cargo-height');
const carSelect = document.getElementById('car-select');
const foldSeatsCheckbox = document.getElementById('fold-seats');
let userExplicitSeatToggle = false;

// Measurement Units (cm vs in)
let currentUnit = 'cm'; // 'cm' | 'in'
const unitButtons = document.querySelectorAll('.unit-btn');
const unitLabelL = document.getElementById('unit-label-l');
const unitLabelW = document.getElementById('unit-label-w');
const unitLabelH = document.getElementById('unit-label-h');

// Preset Categories
const presetCategoryButtons = document.querySelectorAll('.preset-cat-btn');
let activePresetCategory = 'all';

// Car Search & Body Filters
const carPills = document.querySelectorAll('.car-pill');
const carSearchInput = document.getElementById('car-search-input');
const carSearchResults = document.getElementById('car-search-results');
const btnClearCarSearch = document.getElementById('btn-clear-car-search');
const filterCountRow = document.getElementById('filter-count-row');
const filterCountText = document.getElementById('filter-count-text');
const btnResetFilters = document.getElementById('btn-reset-filters');
let activeCarBodyFilter = 'all';
let activeCarSearchQuery = '';
let carSearchDropdownIndex = -1;
let carSearchMatchedList = [];

// Fleet Matcher Modal
const btnFleetCheck = document.getElementById('btn-fleet-check');
const btnOpenFleetPrompt = document.getElementById('btn-open-fleet-prompt');
const fleetPromptText = document.getElementById('fleet-prompt-text');
const fleetModal = document.getElementById('fleet-modal');
const fleetModalBackdrop = document.getElementById('fleet-modal-backdrop');
const btnCloseFleetModal = document.getElementById('btn-close-fleet-modal');
const fleetModalSubtitle = document.getElementById('fleet-modal-subtitle');
const fleetStatUp = document.getElementById('fleet-stat-up');
const fleetStatFolded = document.getElementById('fleet-stat-folded');
const fleetStatWont = document.getElementById('fleet-stat-wont');
const fleetTabs = document.querySelectorAll('.fleet-tab');
const fleetSearchInput = document.getElementById('fleet-search-input');
const fleetBodyFilter = document.getElementById('fleet-body-filter');
const fleetCardsGrid = document.getElementById('fleet-cards-grid');
let activeFleetFilter = 'all';
let fleetCache = { key: null, data: null, counts: null };

// Fitment Pass Export Modal
const btnExportPass = document.getElementById('btn-export-pass');
const passModal = document.getElementById('pass-modal');
const passModalBackdrop = document.getElementById('pass-modal-backdrop');
const btnClosePassModal = document.getElementById('btn-close-pass-modal');
const fitmentPassCanvas = document.getElementById('fitment-pass-canvas');
const btnDownloadPass = document.getElementById('btn-download-pass');
const btnCopyPass = document.getElementById('btn-copy-pass');
const btnSharePass = document.getElementById('btn-share-pass');

const resultBanner = document.getElementById('result-banner');
const resultExplanation = document.getElementById('result-explanation');

// Angle Strategy & Ingress Controls
const strategyBadge = document.getElementById('strategy-badge');
const strategyHeading = document.getElementById('strategy-heading');
const chipIngress = document.getElementById('chip-ingress');
const chipStowed = document.getElementById('chip-stowed');
const btnSimulateIngress = document.getElementById('btn-simulate-ingress');
const animBtnLabel = document.getElementById('anim-btn-label');
const btnToggleAdvanced = document.getElementById('btn-toggle-advanced');
const btnShareLink = document.getElementById('btn-share-link');
const toastNotification = document.getElementById('toast-notification');

function showToast(message) {
  if (!toastNotification) return;
  toastNotification.textContent = message;
  toastNotification.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toastNotification.classList.remove('show');
  }, 2800);
}

const advancedControlsPanel = document.getElementById('advanced-controls-panel');
const strategyPills = document.querySelectorAll('.strategy-pill');
const customAngleSlider = document.getElementById('custom-angle-slider');
const angleSliderLabel = document.getElementById('angle-slider-label');
const angleValueBadge = document.getElementById('angle-value-badge');
const angleStatusHint = document.getElementById('angle-status-hint');
const tickButtons = document.querySelectorAll('.tick-btn');

const specFloor = document.getElementById('spec-floor');
const specArches = document.getElementById('spec-arches');
const specRoof = document.getElementById('spec-roof');
const specAperture = document.getElementById('spec-aperture');
const specsCarName = document.getElementById('specs-car-name');
const hudBodyType = document.getElementById('hud-body-type');

const presetButtons = document.querySelectorAll('.preset-btn');
const view3dContainer = document.getElementById('view-3d-container');
const camButtons = document.querySelectorAll('.cam-btn[data-view]');
const btnXRayToggle = document.getElementById('btn-xray-toggle');
const btnBootToggle = document.getElementById('btn-boot-toggle');


// Item Quantity Multiplier (1x, 2x, 3x)
let itemQuantity = 1;
const qtyButtons = document.querySelectorAll('.qty-btn');

// Load Mode Switcher & Real-World Trip Bundles
let activeLoadMode = 'single'; // 'single' or 'bundle'
let activeBundleId = 'family-holiday';
const loadModeTabs = document.querySelectorAll('.load-mode-tab');
const singleItemContainer = document.getElementById('single-item-container');
const bundlesContainer = document.getElementById('bundles-container');
const bundleButtons = document.querySelectorAll('.bundle-btn');
const qtyToggleWrap = document.getElementById('qty-toggle-wrap');

const tripBundles = [
  {
    id: 'family-holiday',
    name: 'Family Holiday',
    icon: '🌴',
    summary: '2× Large Suitcases + 1× Baby Stroller',
    items: [
      { name: 'Suitcase 1 (Large)', l: 70, w: 48, h: 28, color: '#1d4ed8', edgeColor: '#93c5fd', type: 'suitcase' },
      { name: 'Suitcase 2 (Large)', l: 70, w: 48, h: 28, color: '#334155', edgeColor: '#cbd5e1', type: 'suitcase' },
      { name: 'Baby Stroller (Folded)', l: 85, w: 60, h: 38, color: '#0f766e', edgeColor: '#5eead4', type: 'stroller' }
    ]
  },
  {
    id: 'airport-run',
    name: 'Airport Run',
    icon: '✈️',
    summary: '4× Cabin Suitcases',
    items: [
      { name: 'Cabin Bag 1 (Navy)', l: 55, w: 40, h: 20, color: '#1e3a8a', edgeColor: '#60a5fa', type: 'cabin' },
      { name: 'Cabin Bag 2 (Slate)', l: 55, w: 40, h: 20, color: '#475569', edgeColor: '#94a3b8', type: 'cabin' },
      { name: 'Cabin Bag 3 (Burgundy)', l: 55, w: 40, h: 20, color: '#881337', edgeColor: '#f43f5e', type: 'cabin' },
      { name: 'Cabin Bag 4 (Forest)', l: 55, w: 40, h: 20, color: '#14532d', edgeColor: '#4ade80', type: 'cabin' }
    ]
  },
  {
    id: 'golf-weekend',
    name: 'Golf Trip',
    icon: '⛳',
    summary: '2× Golf Cart Bags + 2× Duffels',
    items: [
      { name: 'Golf Bag 1 with Clubs', l: 122, w: 32, h: 30, color: '#15803d', edgeColor: '#86efac', type: 'golf' },
      { name: 'Golf Bag 2 with Clubs', l: 122, w: 32, h: 30, color: '#1e293b', edgeColor: '#64748b', type: 'golf' },
      { name: 'Weekend Duffel 1', l: 52, w: 30, h: 26, color: '#b45309', edgeColor: '#fcd34d', type: 'duffel' },
      { name: 'Weekend Duffel 2', l: 52, w: 30, h: 26, color: '#0369a1', edgeColor: '#38bdf8', type: 'duffel' }
    ]
  },
  {
    id: 'camping-weekend',
    name: 'Weekend Camping',
    icon: '🏕️',
    summary: 'Tent + Cooler Box + 2× Duffels',
    items: [
      { name: '4-Person Tent Roll', l: 75, w: 30, h: 30, color: '#3f6212', edgeColor: '#a3e635', type: 'tent' },
      { name: '50L Cooler Box', l: 58, w: 40, h: 42, color: '#0284c7', edgeColor: '#bae6fd', type: 'cooler' },
      { name: 'Gear Duffel 1', l: 60, w: 32, h: 28, color: '#c2410c', edgeColor: '#fdba74', type: 'duffel' },
      { name: 'Gear Duffel 2', l: 60, w: 32, h: 28, color: '#4338ca', edgeColor: '#a5b4fc', type: 'duffel' }
    ]
  },
  {
    id: 'ikea-haul',
    name: 'IKEA Furniture Haul',
    icon: '🪑',
    summary: 'Billy Bookcase + Flat-pack Desk',
    items: [
      { name: 'IKEA Billy Bookcase Box', l: 205, w: 30, h: 13, color: '#78350f', edgeColor: '#fbbf24', type: 'flatpack' },
      { name: 'Flat-pack Desk Box', l: 135, w: 65, h: 12, color: '#92400e', edgeColor: '#fde68a', type: 'flatpack' }
    ]
  }
];

// Showroom 3D Paint Color
let currentCarPaintColor = '#2563eb'; // Royal Blue Metallic default
const paintSwatches = document.querySelectorAll('.paint-swatch');

// Volume Capacity Meter DOM Elements
const volumeCapacityCard = document.getElementById('volume-capacity-card');
const cargoVolumeVal = document.getElementById('cargo-volume-val');
const bootVolumeVal = document.getElementById('boot-volume-val');
const volumePercentBadge = document.getElementById('volume-percent-badge');
const volumeMeterBar = document.getElementById('volume-meter-bar');
const volumeFooterTip = document.getElementById('volume-footer-tip');

// Safety Transport Advisory DOM Elements
const safetyAdvisoryCard = document.getElementById('safety-advisory-card');
const advisoryIcon = document.getElementById('advisory-icon');
const advisoryTitle = document.getElementById('advisory-title');
const advisoryText = document.getElementById('advisory-text');

// Compare Modal DOM Elements
const btnOpenCompare = document.getElementById('btn-open-compare');
const compareModal = document.getElementById('compare-modal');
const compareModalBackdrop = document.getElementById('compare-modal-backdrop');
const btnCloseCompareModal = document.getElementById('btn-close-compare-modal');
const compareSelectA = document.getElementById('compare-select-a');
const compareSelectB = document.getElementById('compare-select-b');
const compareSearchB = document.getElementById('compare-search-b');
const compareCardsGrid = document.getElementById('compare-cards-grid');
const compareWinnerBanner = document.getElementById('compare-winner-banner');
const compareWinnerText = document.getElementById('compare-winner-text');

// Custom Car Builder DOM Elements
const btnOpenCustomCar = document.getElementById('btn-open-custom-car');
const customCarModal = document.getElementById('custom-car-modal');
const customCarBackdrop = document.getElementById('custom-car-backdrop');
const btnCloseCustomCarModal = document.getElementById('btn-close-custom-car-modal');
const btnCancelCustomCar = document.getElementById('btn-cancel-custom-car');
const customCarForm = document.getElementById('custom-car-form');
const savedCustomCarsSection = document.getElementById('saved-custom-cars-section');
const savedCustomCarsList = document.getElementById('saved-custom-cars-list');

// Three.js State
let scene, camera, renderer, controls;
let car3DGroup = null;
let apertureOverlayGroup = null;
let cargo3DMesh = null;
let plinthGroup = null;
let gridHelper = null;
let flankFill = null;
let flankFillOpposite = null;
let bootInteriorLight = null;
let lastBuiltCarKey = null;
let needsRender = true;
let animFrameId = null;
let isControlsInteracting = false;

function requestRender() {
  needsRender = true;
  if (!animFrameId && typeof animateThree === 'function' && !document.hidden && renderer && scene && camera) {
    animFrameId = requestAnimationFrame(animateThree);
  }
}

/**
 * Disposes geometries and non-shared materials in an Object3D hierarchy
 * to eliminate WebGL memory leaks on dynamic car and cargo re-creation.
 */
function disposeHierarchy(obj) {
  if (!obj) return;
  obj.traverse(child => {
    if (child.geometry) {
      child.geometry.dispose();
    }
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach(mat => {
        if (!mat) return;
        mat.dispose();
      });
    }
  });
}

function extractNumber(obj, candidateKeys, fallback) {
  if (!obj || typeof obj !== 'object') return fallback;

  const objectKeys = Object.keys(obj);
  const normalizedKeyMap = objectKeys.map(k => ({
    original: k,
    clean: k.toLowerCase().replace(/[^a-z0-9]/g, '')
  }));

  for (const candidate of candidateKeys) {
    const cleanCand = candidate.toLowerCase().replace(/[^a-z0-9]/g, '');
    const found = normalizedKeyMap.find(k => k.clean === cleanCand);
    if (found) {
      const val = parseFloat(obj[found.original]);
      if (!isNaN(val) && val > 0) return val;
    }
  }

  const subObjects = ['boot', 'cargo', 'dimensions', 'specs', 'measurements', 'interior', 'seats_folded', 'folded'];
  for (const sub of subObjects) {
    if (obj[sub] && typeof obj[sub] === 'object') {
      const nestedVal = extractNumber(obj[sub], candidateKeys, null);
      if (nestedVal !== null) return nestedVal;
    }
  }

  return fallback;
}

function normalizeCar(raw, index = 0) {
  if (!raw || typeof raw !== 'object') {
    return defaultCars[index % defaultCars.length];
  }

  const name = raw.name || raw.model || (raw.make ? `${raw.make} ${raw.model || ''}`.trim() : '') || raw.title || raw.vehicle || `Vehicle ${index + 1}`;
  const id = String(raw.id || raw.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'));

  const rawBody = String(raw.body_type || raw.bodyType || raw.type || raw.style || '').toLowerCase();
  let body_type = 'hatchback';
  if (rawBody.includes('estate') || rawBody.includes('wagon') || rawBody.includes('touring') || rawBody.includes('avant')) {
    body_type = 'estate';
  } else if (rawBody.includes('suv') || rawBody.includes('crossover') || rawBody.includes('4x4')) {
    body_type = 'suv';
  } else if (rawBody.includes('saloon') || rawBody.includes('sedan')) {
    body_type = 'saloon';
  }

  const floorFolded = extractNumber(raw, [
    'floor_length_seats_folded', 'floorlengthseatsfolded', 'seats_folded_length', 'seatsfoldedlength',
    'folded_length', 'foldedlength', 'seats_down_length', 'seatsdownlength', 'boot_length_folded',
    'bootlengthfolded', 'max_cargo_length', 'maxlength', 'length_folded'
  ], 140);

  const floorUp = extractNumber(raw, [
    'floor_length_seats_up', 'floorlengthseatsup', 'seats_up_length', 'seatsuplength',
    'floor_length_standard', 'floorlengthstandard', 'floor_length', 'floorlength',
    'boot_length', 'bootlength', 'standard_length', 'min_length', 'minlength', 'length'
  ], 77);

  const overallLength = extractNumber(raw, ['overall_length', 'overalllength', 'car_length', 'total_length'], Math.max(420, floorFolded + 270));
  const overallWidth = extractNumber(raw, ['overall_width', 'overallwidth', 'car_width', 'total_width'], 180);
  const overallHeight = extractNumber(raw, ['overall_height', 'overallheight', 'car_height', 'total_height'], 146);
  const wheelbase = extractNumber(raw, ['wheelbase', 'wheel_base'], 265);

  const archWidth = extractNumber(raw, [
    'wheel_arch_width', 'wheelarchwidth', 'width_between_arches', 'widthbetweenwheelarches',
    'arch_width', 'archwidth', 'min_width', 'minwidth', 'boot_width', 'bootwidth', 'cargo_width', 'width'
  ], 100);

  const roofHeight = extractNumber(raw, [
    'roof_height', 'roofheight', 'interior_height', 'interiorheight',
    'boot_height', 'bootheight', 'cargo_height', 'max_height', 'height'
  ], 71);

  const apertureWidth = extractNumber(raw, [
    'aperture_width', 'aperturewidth', 'tailgate_width', 'tailgatewidth',
    'opening_width', 'openingwidth', 'hatch_width', 'hatchwidth'
  ], archWidth + 2);

  const apertureHeight = extractNumber(raw, [
    'aperture_height', 'apertureheight', 'tailgate_height', 'tailgateheight',
    'opening_height', 'openingheight', 'hatch_height', 'hatchheight'
  ], roofHeight - 4);

  const rakeAngle = extractNumber(raw, [
    'rake_angle_deg', 'rakeangledeg', 'rake_angle', 'rakeangle',
    'rear_window_angle', 'rearwindowangle', 'window_angle', 'rake', 'rear_rake'
  ], 29.4);

  const make = String(raw.make || '').trim() || (name.split(/\s+/)[0] || '');
  const model = String(raw.model || '').trim();
  const generation = String(raw.generation || '').trim();
  const years = String(raw.years || '').trim();
  const brand_style = String(raw.brand_style || raw.brandStyle || '').trim().toLowerCase();
  const aliases = Array.isArray(raw.aliases) ? raw.aliases.map(a => String(a)) : [];
  const searchText = normalizeSearchText([id, name, make, model, generation, years, body_type, ...aliases].join(' '));

  return {
    id,
    name,
    make,
    model,
    generation,
    years,
    brand_style,
    aliases,
    _searchText: searchText,
    body_type,
    overall_length: overallLength,
    overall_width: overallWidth,
    overall_height: overallHeight,
    wheelbase: wheelbase,
    floor_length_seats_folded: floorFolded,
    floor_length_seats_up: floorUp,
    wheel_arch_width: archWidth,
    roof_height: roofHeight,
    aperture_width: apertureWidth,
    aperture_height: apertureHeight,
    rake_angle_deg: rakeAngle
  };
}

function buildGroupedCarOptionsHtml(carList, selectedId) {
  const customCars = [];
  const makeMap = new Map();

  carList.forEach(car => {
    const globalIdx = vehicles.indexOf(car);
    if (globalIdx < 0) return;
    if (car.is_custom) {
      customCars.push({ car, globalIdx });
    } else {
      const makeLabel = car.make || (car.name ? car.name.split(/\s+/)[0] : 'Other');
      if (!makeMap.has(makeLabel)) makeMap.set(makeLabel, []);
      makeMap.get(makeLabel).push({ car, globalIdx });
    }
  });

  const renderOpt = ({ car, globalIdx }) =>
    `<option value="${globalIdx}" ${car.id === selectedId ? 'selected' : ''}>${escapeHtml(car.name)}</option>`;

  let html = '';
  if (customCars.length > 0) {
    html += `<optgroup label="Custom Vehicles">${customCars.map(renderOpt).join('')}</optgroup>`;
  }

  const sortedMakes = Array.from(makeMap.keys()).sort((a, b) =>
    a.localeCompare(b, 'en', { sensitivity: 'base' })
  );
  sortedMakes.forEach(make => {
    html += `<optgroup label="${escapeHtml(make)}">${makeMap.get(make).map(renderOpt).join('')}</optgroup>`;
  });

  return html;
}

function matchesCarQuery(car, rawQuery) {
  const q = normalizeSearchText(rawQuery);
  if (!q) return true;
  const hay = car._searchText || normalizeSearchText(`${car.name} ${car.id} ${car.body_type}`);
  const tokens = q.split(/\s+/).filter(Boolean);
  return tokens.every(tok => hay.includes(tok));
}

function updateDynamicCarCountUI() {
  const count = vehicles.length;
  if (btnOpenFleetPrompt) {
    btnOpenFleetPrompt.textContent = `Check All ${count} Cars →`;
  }
}

function updatePageSeoMetadata(car, isExplicitSelection = false) {
  if (!car) return;
  const preselected = (document.documentElement && document.documentElement.dataset && document.documentElement.dataset.preselectedCar) || '';
  const urlParams = new URLSearchParams(window.location.search);
  const hasCarParam = urlParams.has('car');
  if (!isExplicitSelection && !preselected && !hasCarParam) return;

  document.title = `${car.name} Boot Dimensions & 3D Fitment Calculator | Will It Fit In The Boot?`;
  if (!car.is_custom) {
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://www.willitfitintheboot.co.uk/cars/${car.id}/`);
    }
  }
}

function selectCarById(carId, opts = {}) {
  const targetIdx = vehicles.findIndex(v => v.id === carId);
  if (targetIdx < 0) return;
  selectedCar = vehicles[targetIdx];
  if (carSelect) {
    // If active body filter hides this car, reset body filter to 'all' so select syncs cleanly
    const optExists = Array.from(carSelect.options).some(o => parseInt(o.value, 10) === targetIdx);
    if (!optExists) {
      activeCarBodyFilter = 'all';
      carPills.forEach(p => p.classList.toggle('active', p.dataset.body === 'all'));
      carSelect.innerHTML = buildGroupedCarOptionsHtml(vehicles, selectedCar.id);
      if (filterCountRow) filterCountRow.style.display = 'none';
    }
    carSelect.value = String(targetIdx);
  }
  if (!opts.keepUserSeatToggle) {
    userExplicitSeatToggle = false;
  }
  manualAngleSliderValue = null;
  updatePageSeoMetadata(selectedCar, true);
  evaluateFitment();
}

function closeCarSearchDropdown() {
  if (!carSearchResults || !carSearchInput) return;
  carSearchResults.hidden = true;
  carSearchResults.innerHTML = '';
  carSearchDropdownIndex = -1;
  carSearchMatchedList = [];
  carSearchInput.setAttribute('aria-expanded', 'false');
}

function renderCarSearchDropdown(queryText) {
  if (!carSearchResults || !carSearchInput) return;
  const trimmed = (queryText || '').trim();
  if (btnClearCarSearch) {
    btnClearCarSearch.style.display = trimmed ? 'block' : 'none';
  }
  if (!trimmed) {
    closeCarSearchDropdown();
    return;
  }

  const matched = vehicles.filter(car => {
    const matchesBody = (activeCarBodyFilter === 'all') || (car.body_type.toLowerCase() === activeCarBodyFilter);
    return matchesBody && matchesCarQuery(car, trimmed);
  });

  carSearchMatchedList = matched.slice(0, 25);
  carSearchDropdownIndex = matched.length > 0 ? 0 : -1;
  carSearchInput.setAttribute('aria-expanded', 'true');
  carSearchResults.hidden = false;

  if (matched.length === 0) {
    trackEmptyCarSearch(trimmed);
    const issueTitle = encodeURIComponent(`Car Request: ${trimmed}`);
    const issueBody = encodeURIComponent(`Please add boot dimensions for:\n- Vehicle: ${trimmed}\n- Notes / Year: `);
    const requestHref = `https://github.com/Jonicus-K/WillItFitInTheBoot/issues/new?title=${issueTitle}&body=${issueBody}`;
    carSearchResults.innerHTML = `
      <div class="car-search-empty">
        <p class="car-search-empty-title">No built-in match for "<strong>${escapeHtml(trimmed)}</strong>"</p>
        <div class="car-search-empty-actions">
          <button type="button" class="car-search-empty-btn primary" id="btn-empty-add-custom">➕ Model "${escapeHtml(trimmed)}" as Custom Car</button>
          <a href="${requestHref}" target="_blank" rel="noopener noreferrer" class="car-search-empty-btn">Request we add it →</a>
        </div>
      </div>
    `;
    const btnEmptyAdd = document.getElementById('btn-empty-add-custom');
    if (btnEmptyAdd) {
      btnEmptyAdd.addEventListener('click', () => {
        closeCarSearchDropdown();
        openCustomCarModal(trimmed);
      });
    }
    return;
  }

  const rowsHtml = carSearchMatchedList.map((car, i) => `
    <button type="button" class="car-search-option ${i === 0 ? 'focused' : ''}" role="option" aria-selected="${i === 0 ? 'true' : 'false'}" data-car-id="${escapeHtml(car.id)}" data-idx="${i}">
      <div class="car-search-opt-main">
        <span class="car-search-opt-name">${escapeHtml(car.name)}</span>
        <span class="car-search-opt-body">${escapeHtml(car.body_type)}</span>
      </div>
      <span class="car-search-opt-meta">${car.floor_length_seats_up}/${car.floor_length_seats_folded}cm floor • ${car.wheel_arch_width}cm wide</span>
    </button>
  `).join('');

  const overflowHtml = matched.length > carSearchMatchedList.length
    ? `<div class="car-search-overflow">Showing first ${carSearchMatchedList.length} of ${matched.length} matches — keep typing to narrow</div>`
    : '';

  carSearchResults.innerHTML = rowsHtml + overflowHtml;
  carSearchResults.querySelectorAll('.car-search-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const cid = btn.dataset.carId;
      selectCarById(cid);
      if (carSearchInput) carSearchInput.value = '';
      if (btnClearCarSearch) btnClearCarSearch.style.display = 'none';
      closeCarSearchDropdown();
    });
  });
}

const trackEmptyCarSearch = debounce((query) => {
  trackEvent('car_search_empty', { query });
}, 500);

async function init() {
  try {
    const res = await fetch(`${BASE_PATH}data/cars.json?v=${DATA_VERSION}`);
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    const rawData = await res.json();
    let carArray = [];

    if (Array.isArray(rawData)) carArray = rawData;
    else if (rawData && Array.isArray(rawData.cars)) carArray = rawData.cars;
    else if (rawData && Array.isArray(rawData.vehicles)) carArray = rawData.vehicles;
    else if (rawData && typeof rawData === 'object') carArray = Object.keys(rawData).map(k => ({ id: k, ...rawData[k] }));

    vehicles = carArray.map((car, idx) => normalizeCar(car, idx));
  } catch (err) {
    console.warn('Using built-in vehicle registry:', err);
    vehicles = defaultCars.map((car, idx) => normalizeCar(car, idx));
  }

  if (!vehicles || vehicles.length === 0) {
    vehicles = defaultCars.map((car, idx) => normalizeCar(car, idx));
  }

  // Load saved custom vehicles from localStorage
  try {
    const savedCustom = localStorage.getItem('wib_custom_cars');
    if (savedCustom) {
      const parsedCustom = JSON.parse(savedCustom);
      if (Array.isArray(parsedCustom) && parsedCustom.length > 0) {
        const normalizedCustom = parsedCustom.map((c, i) => {
          const norm = normalizeCar(c, i);
          norm.is_custom = true;
          return norm;
        });
        vehicles = [...normalizedCustom, ...vehicles];
      }
    }
  } catch (e) {
    console.warn('Error reading saved custom cars from localStorage:', e);
  }

  // Sort vehicles in alphabetical order by name (case-insensitive & locale-aware)
  vehicles.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'en', { sensitivity: 'base', numeric: true }));

  // Backward compatibility alias table for legacy car URLs
  const CAR_ID_ALIASES = {
    'bmw-3-series-saloon-e90': 'bmw-3-series-saloon',
    'bmw-3-series-g20': 'bmw-3-series-saloon',
    'ford-fiesta-mk7': 'ford-fiesta-mk8',
    'ford-focus-mk2': 'ford-focus-mk4',
    'ford-focus-estate-mk4': 'ford-focus-estate',
    'honda-civic-mk8': 'honda-civic-mk11',
    'nissan-qashqai-mk1': 'nissan-qashqai-mk3',
    'skoda-octavia-estate-mk2': 'skoda-octavia-estate',
    'vauxhall-astra-h': 'vauxhall-astra-l',
    'vw-golf-mk5': 'vw-golf-mk8'
  };

  // URL parameter & static preselected car support for direct deep-linking & SEO landing pages
  const urlParams = new URLSearchParams(window.location.search);
  const preselectedCar = (document.documentElement && document.documentElement.dataset && document.documentElement.dataset.preselectedCar) || '';
  let paramCar = urlParams.get('car') || preselectedCar;
  if (paramCar && CAR_ID_ALIASES[paramCar.toLowerCase()]) {
    paramCar = CAR_ID_ALIASES[paramCar.toLowerCase()];
  }
  let selectedIdx = -1;

  if (paramCar) {
    const cleanParam = paramCar.toLowerCase().replace(/[^a-z0-9]/g, '');
    selectedIdx = vehicles.findIndex(v => {
      const cleanId = (v.id || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      return cleanId === cleanParam;
    });
    if (selectedIdx < 0) {
      selectedIdx = vehicles.findIndex(v => {
        const cleanId = (v.id || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanName = (v.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        return cleanId.includes(cleanParam) || cleanParam.includes(cleanId) || cleanName.includes(cleanParam);
      });
    }
  }

  // If no URL parameter matched, default to Volkswagen Golf (Mk8) or fallback to first car
  if (selectedIdx < 0) {
    selectedIdx = vehicles.findIndex(v => v.id === 'vw-golf-mk8');
    if (selectedIdx < 0) selectedIdx = 0;
  }

  selectedCar = vehicles[selectedIdx];
  carSelect.innerHTML = buildGroupedCarOptionsHtml(vehicles, selectedCar.id);
  carSelect.value = String(selectedIdx);
  updateDynamicCarCountUI();
  updatePageSeoMetadata(selectedCar, false);

  const paramItem = urlParams.get('item');
  if (paramItem) {
    const p = paramItem.toLowerCase();
    if (p.includes('65')) {
      cargoLengthInput.value = 160; cargoWidthInput.value = 98; cargoHeightInput.value = 18;
      highlightPreset('160', '98', '18');
    } else if (p.includes('55')) {
      cargoLengthInput.value = 140; cargoWidthInput.value = 85; cargoHeightInput.value = 16;
      highlightPreset('140', '85', '16');
    } else if (p.includes('wash')) {
      cargoLengthInput.value = 60; cargoWidthInput.value = 60; cargoHeightInput.value = 85;
      highlightPreset('60', '60', '85');
    } else if (p.includes('ikea') || p.includes('bookcase')) {
      cargoLengthInput.value = 205; cargoWidthInput.value = 30; cargoHeightInput.value = 13;
      highlightPreset('205', '30', '13');
    } else if (p.includes('suit') || p.includes('luggage')) {
      cargoLengthInput.value = 70; cargoWidthInput.value = 48; cargoHeightInput.value = 28;
      highlightPreset('70', '48', '28');
    } else if (p.includes('bike') || p.includes('bicycle')) {
      cargoLengthInput.value = 175; cargoWidthInput.value = 65; cargoHeightInput.value = 105;
      highlightPreset('175', '65', '105');
    }
  }

  if (urlParams.has('unit')) {
    const u = urlParams.get('unit').toLowerCase();
    if (u === 'in' || u === 'inch' || u === 'inches') {
      switchUnit('in', { silent: true });
    }
  }

  if (urlParams.has('length')) cargoLengthInput.value = urlParams.get('length');
  else if (urlParams.has('l')) cargoLengthInput.value = urlParams.get('l');

  if (urlParams.has('width')) cargoWidthInput.value = urlParams.get('width');
  else if (urlParams.has('w')) cargoWidthInput.value = urlParams.get('w');

  if (urlParams.has('height')) cargoHeightInput.value = urlParams.get('height');
  else if (urlParams.has('h')) cargoHeightInput.value = urlParams.get('h');

  if (urlParams.has('qty')) {
    const q = parseInt(urlParams.get('qty'), 10);
    if (q >= 1 && q <= 3) {
      itemQuantity = q;
      qtyButtons.forEach(b => b.classList.toggle('active', parseInt(b.dataset.qty, 10) === q));
    }
  }

  if (urlParams.get('mode') === 'bundle') {
    const bParam = urlParams.get('bundle');
    const matchedBundle = bParam && tripBundles.find(b => b.id === bParam);
    if (matchedBundle) activeBundleId = matchedBundle.id;
    activeLoadMode = 'bundle';
    loadModeTabs.forEach(t => {
      const isBundle = t.dataset.mode === 'bundle';
      t.classList.toggle('active', isBundle);
      t.setAttribute('aria-selected', isBundle ? 'true' : 'false');
    });
    if (singleItemContainer) singleItemContainer.style.display = 'none';
    if (bundlesContainer) bundlesContainer.style.display = 'flex';
    if (qtyToggleWrap) qtyToggleWrap.style.display = 'none';
    bundleButtons.forEach(b => b.classList.toggle('active', b.dataset.bundle === activeBundleId));
  }

  if (urlParams.has('seats') || urlParams.has('seatsFolded')) {
    const val = (urlParams.get('seats') || urlParams.get('seatsFolded')).toLowerCase();
    foldSeatsCheckbox.checked = (val === 'down' || val === 'folded' || val === '1' || val === 'true');
    userExplicitSeatToggle = true;
  } else {
    foldSeatsCheckbox.checked = false;
    userExplicitSeatToggle = false;
  }
  if (urlParams.has('boot')) {
    isTailgateOpen = urlParams.get('boot') === 'open' || urlParams.get('boot') === '1';
  }

  initThreeStudio();
  attachEvents();
  evaluateFitment();
}


/* ==========================================================================
   ENHANCED FEATURES: UNITS, CAR FILTERS, FLEET MATCHER & FITMENT PASS
   ========================================================================== */

function switchUnit(newUnit, opts = {}) {
  if (newUnit === currentUnit) return;
  const currentL = parseFloat(cargoLengthInput.value) || 0;
  const currentW = parseFloat(cargoWidthInput.value) || 0;
  const currentH = parseFloat(cargoHeightInput.value) || 0;

  if (newUnit === 'in') {
    // cm -> in
    cargoLengthInput.value = (currentL / 2.54).toFixed(1);
    cargoWidthInput.value = (currentW / 2.54).toFixed(1);
    cargoHeightInput.value = (currentH / 2.54).toFixed(1);
    cargoLengthInput.step = '0.5';
    cargoWidthInput.step = '0.5';
    cargoHeightInput.step = '0.5';
  } else {
    // in -> cm
    cargoLengthInput.value = Math.round(currentL * 2.54);
    cargoWidthInput.value = Math.round(currentW * 2.54);
    cargoHeightInput.value = Math.round(currentH * 2.54);
    cargoLengthInput.step = '1';
    cargoWidthInput.step = '1';
    cargoHeightInput.step = '1';
  }

  currentUnit = newUnit;

  unitButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.unit === newUnit);
  });

  if (unitLabelL) unitLabelL.textContent = newUnit;
  if (unitLabelW) unitLabelW.textContent = newUnit;
  if (unitLabelH) unitLabelH.textContent = newUnit;

  if (!opts.silent) {
    evaluateFitment();
    showToast(`Switched units to ${newUnit === 'in' ? 'Inches' : 'Centimeters'}`);
  }
}

function filterPresetCategories(cat) {
  activePresetCategory = cat;
  presetCategoryButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });

  presetButtons.forEach(btn => {
    const itemCat = btn.dataset.cat;
    if (cat === 'all' || itemCat === cat) {
      btn.style.display = 'inline-flex';
    } else {
      btn.style.display = 'none';
    }
  });
}

function populateCarSelect(filterType = 'all', searchQuery = '') {
  activeCarBodyFilter = filterType;
  activeCarSearchQuery = searchQuery.trim();

  const filtered = vehicles.filter(car => {
    const matchesBody = (activeCarBodyFilter === 'all') || (car.body_type.toLowerCase() === activeCarBodyFilter);
    const matchesSearch = !activeCarSearchQuery || matchesCarQuery(car, activeCarSearchQuery);
    return matchesBody && matchesSearch;
  });

  if (filtered.length === 0) {
    carSelect.innerHTML = '<option value="" disabled selected>No matching cars found</option>';
    if (filterCountRow) filterCountRow.style.display = 'flex';
    if (filterCountText) filterCountText.textContent = `0 of ${vehicles.length} cars match`;
    return;
  }

  const currentId = selectedCar ? selectedCar.id : null;
  let targetIdx = filtered.findIndex(v => v.id === currentId);
  if (targetIdx < 0) targetIdx = 0;

  const chosenCar = filtered[targetIdx];
  const globalIdx = vehicles.findIndex(v => v.id === chosenCar.id);
  const changedCar = !selectedCar || selectedCar.id !== chosenCar.id;

  carSelect.innerHTML = buildGroupedCarOptionsHtml(filtered, chosenCar.id);
  carSelect.value = String(globalIdx);
  selectedCar = vehicles[globalIdx];

  if (filterCountRow && filterCountText) {
    if (activeCarBodyFilter !== 'all' || activeCarSearchQuery) {
      filterCountRow.style.display = 'flex';
      filterCountText.textContent = `Showing ${filtered.length} of ${vehicles.length} cars`;
    } else {
      filterCountRow.style.display = 'none';
    }
  }

  if (btnClearCarSearch) {
    btnClearCarSearch.style.display = activeCarSearchQuery ? 'block' : 'none';
  }

  if (changedCar) {
    updatePageSeoMetadata(selectedCar, true);
    evaluateFitment();
  }
}

function openFleetModal() {
  if (!fleetModal) return;
  renderFleetModal();
  fleetModal.classList.add('open');
  fleetModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeFleetModal() {
  if (!fleetModal) return;
  fleetModal.classList.remove('open');
  fleetModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderFleetModal() {
  const inputL = parseFloat(cargoLengthInput.value) || 0;
  const inputW = parseFloat(cargoWidthInput.value) || 0;
  const inputH = parseFloat(cargoHeightInput.value) || 0;
  const cmL = currentUnit === 'in' ? inputL * 2.54 : inputL;
  const cmW = currentUnit === 'in' ? inputW * 2.54 : inputW;
  const cmH = currentUnit === 'in' ? inputH * 2.54 : inputH;

  const dimsLabel = currentUnit === 'in'
    ? `${inputL} × ${inputW} × ${inputH} in (${Math.round(cmL)} × ${Math.round(cmW)} × ${Math.round(cmH)} cm)`
    : `${Math.round(cmL)} × ${Math.round(cmW)} × ${Math.round(cmH)} cm (${(cmL / 2.54).toFixed(1)} × ${(cmW / 2.54).toFixed(1)} × ${(cmH / 2.54).toFixed(1)} in)`;

  if (fleetModalSubtitle) {
    fleetModalSubtitle.textContent = itemQuantity > 1
      ? `Cargo: ${itemQuantity}× ${dimsLabel}`
      : `Cargo: ${dimsLabel}`;
  }

  const cacheKey = `${Math.round(cmL * 10)}_${Math.round(cmW * 10)}_${Math.round(cmH * 10)}_${itemQuantity}_${vehicles.length}`;
  let fleetData, counts;

  if (fleetCache.key === cacheKey && fleetCache.data) {
    fleetData = fleetCache.data;
    counts = fleetCache.counts;
  } else {
    let countUp = 0;
    let countFolded = 0;
    let countWont = 0;

    fleetData = vehicles.map(car => {
      const outcomeUp = solveAllFitmentAngles(car, cmL, cmW, cmH, false, itemQuantity);
      const fitsUp = outcomeUp.optimal.status !== 'colliding';
      const outcomeFolded = solveAllFitmentAngles(car, cmL, cmW, cmH, true, itemQuantity);
      const fitsFolded = outcomeFolded.optimal.status !== 'colliding';

      let category = 'wont_fit';
      let label = "Won't Fit";
      let reqFolded = false;

      if (fitsUp) {
        category = 'seats_up';
        label = 'Fits (Seats Up)';
        countUp++;
      } else if (fitsFolded) {
        category = 'seats_folded';
        label = 'Seats Folded';
        reqFolded = true;
        countFolded++;
      } else {
        category = 'wont_fit';
        label = 'Too Large';
        reqFolded = true;
        countWont++;
      }

      return {
        car,
        category,
        label,
        reqFolded,
        floorUp: car.floor_length_seats_up,
        floorFolded: car.floor_length_seats_folded,
        archWidth: car.wheel_arch_width,
        roofHeight: car.roof_height
      };
    });

    counts = { countUp, countFolded, countWont };
    fleetCache = { key: cacheKey, data: fleetData, counts };
  }

  const { countUp, countFolded, countWont } = counts;

  if (fleetStatUp) fleetStatUp.textContent = countUp;
  if (fleetStatFolded) fleetStatFolded.textContent = countFolded;
  if (fleetStatWont) fleetStatWont.textContent = countWont;

  fleetTabs.forEach(tab => {
    const f = tab.dataset.fleetFilter;
    if (f === 'all') tab.textContent = `All Cars (${vehicles.length})`;
    else if (f === 'fits') tab.textContent = `Fits (${countUp + countFolded})`;
    else if (f === 'seats_up') tab.textContent = `Seats Up (${countUp})`;
    else if (f === 'seats_folded') tab.textContent = `Seats Folded (${countFolded})`;
    else if (f === 'wont_fit') tab.textContent = `Won't Fit (${countWont})`;
  });

  const modalSearch = fleetSearchInput ? fleetSearchInput.value : '';
  const modalBody = fleetBodyFilter ? fleetBodyFilter.value : 'all';

  const filtered = fleetData.filter(item => {
    if (activeFleetFilter === 'fits' && item.category !== 'seats_up' && item.category !== 'seats_folded') return false;
    if (activeFleetFilter !== 'all' && activeFleetFilter !== 'fits' && item.category !== activeFleetFilter) return false;
    if (modalBody !== 'all' && item.car.body_type.toLowerCase() !== modalBody) return false;
    if (modalSearch && !matchesCarQuery(item.car, modalSearch)) return false;
    return true;
  });

  if (!fleetCardsGrid) return;

  if (filtered.length === 0) {
    fleetCardsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 36px 16px; color: var(--text-muted); font-size: 0.9rem;">No vehicles found matching the current filters.</div>';
    return;
  }

  fleetCardsGrid.innerHTML = filtered.map(item => {
    const isCurrent = selectedCar && selectedCar.id === item.car.id;
    const isUp = item.category === 'seats_up';
    const isFolded = item.category === 'seats_folded';
    const pillClass = `fleet-status-pill status-${item.category}`;
    const icon = isUp ? '✓' : (isFolded ? '💺' : '✕');

    return `
      <div class="fleet-card" data-car-id="${escapeHtml(item.car.id)}" data-req-folded="${item.reqFolded}">
        <div class="fleet-card-header">
          <div class="fleet-card-top-row">
            <span class="fleet-body-tag">${escapeHtml(item.car.body_type)}</span>
            <span class="${pillClass}">${icon} ${item.label}</span>
          </div>
          <div class="fleet-card-name">${escapeHtml(item.car.name)} ${isCurrent ? '<span style="color:#38bdf8; font-size:0.75rem;">(Active)</span>' : ''}</div>
        </div>
        <div class="fleet-specs-mini">
          <span>Floor: <strong>${item.floorUp} / ${item.floorFolded}cm</strong></span>
          <span>Width: <strong>${item.archWidth}cm</strong></span>
          <span>Roof: <strong>${item.roofHeight}cm</strong></span>
          <span>Aperture: <strong>${item.car.aperture_width}×${item.car.aperture_height}cm</strong></span>
        </div>
        <button type="button" class="btn-select-fleet-car" data-car-id="${escapeHtml(item.car.id)}" data-req-folded="${item.reqFolded}">
          ${isCurrent ? 'Currently Loaded' : 'Load This Car in 3D →'}
        </button>
      </div>
    `;
  }).join('');

  fleetCardsGrid.querySelectorAll('.btn-select-fleet-car').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const carId = btn.dataset.carId;
      const reqFolded = btn.dataset.reqFolded === 'true';
      foldSeatsCheckbox.checked = reqFolded;
      closeFleetModal();
      selectCarById(carId, { keepUserSeatToggle: true });
      userExplicitSeatToggle = true;
      showToast(`Loaded ${selectedCar.name}!`);
    });
  });
}

function openPassModal() {
  if (!passModal || !fitmentPassCanvas) return;
  drawFitmentPass(fitmentPassCanvas);
  passModal.classList.add('open');
  passModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePassModal() {
  if (!passModal) return;
  passModal.classList.remove('open');
  passModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function drawFitmentPass(canvas) {
  if (!selectedCar || !lastFitResult) return;
  const ctx = canvas.getContext('2d');
  canvas.width = 1200;
  canvas.height = 675;

  // Background Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 1200, 675);
  bgGrad.addColorStop(0, '#060a12');
  bgGrad.addColorStop(0.5, '#0b1329');
  bgGrad.addColorStop(1, '#080d1a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1200, 675);

  // Decorative border
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 1152, 627);

  // Corner Accents
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(24, 54); ctx.lineTo(24, 24); ctx.lineTo(54, 24); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1146, 24); ctx.lineTo(1176, 24); ctx.lineTo(1176, 54); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(24, 621); ctx.lineTo(24, 651); ctx.lineTo(54, 651); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1146, 651); ctx.lineTo(1176, 651); ctx.lineTo(1176, 621); ctx.stroke();

  // Header Logo / Title
  ctx.fillStyle = '#38bdf8';
  ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('WILL IT FIT IN THE BOOT?', 60, 68);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('3D SPATIAL FITMENT CERTIFICATE • willitfitintheboot.co.uk', 60, 88);

  // Status Badge
  const isFit = lastFitResult.status !== 'colliding';
  const seatsFolded = foldSeatsCheckbox.checked;
  let statusText = '✓ GUARANTEED FIT (SEATS UP)';
  let statusColor = '#10b981';
  let statusBg = 'rgba(16, 185, 129, 0.16)';
  let statusBorder = 'rgba(16, 185, 129, 0.4)';

  if (!isFit) {
    statusText = '✕ DOES NOT FIT';
    statusColor = '#ef4444';
    statusBg = 'rgba(239, 68, 68, 0.16)';
    statusBorder = 'rgba(239, 68, 68, 0.4)';
  } else if (seatsFolded) {
    statusText = '⚠ FITS (REAR SEATS FOLDED)';
    statusColor = '#f59e0b';
    statusBg = 'rgba(245, 158, 11, 0.16)';
    statusBorder = 'rgba(245, 158, 11, 0.4)';
  }

  // Draw Status Pill
  ctx.fillStyle = statusBg;
  ctx.strokeStyle = statusBorder;
  ctx.lineWidth = 1.5;
  if (ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(60, 114, 380, 42, 21);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillRect(60, 114, 380, 42);
    ctx.strokeRect(60, 114, 380, 42);
  }

  ctx.fillStyle = statusColor;
  ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(statusText, 80, 140);

  // Vehicle Info
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(selectedCar.name, 60, 196);

  ctx.fillStyle = '#64748b';
  ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`BODY TYPE: ${selectedCar.body_type.toUpperCase()} • CONFIGURATION: ${seatsFolded ? 'SEATS FOLDED FLAT' : 'SEATS IN PLACE'}`, 60, 222);

  // Cargo Specs Box
  const inputL = parseFloat(cargoLengthInput.value) || 0;
  const inputW = parseFloat(cargoWidthInput.value) || 0;
  const inputH = parseFloat(cargoHeightInput.value) || 0;
  const cmL = currentUnit === 'in' ? inputL * 2.54 : inputL;
  const cmW = currentUnit === 'in' ? inputW * 2.54 : inputW;
  const cmH = currentUnit === 'in' ? inputH * 2.54 : inputH;

  const inL = (cmL / 2.54).toFixed(1);
  const inW = (cmW / 2.54).toFixed(1);
  const inH = (cmH / 2.54).toFixed(1);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  if (ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(60, 250, 480, 105, 12);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillRect(60, 250, 480, 105);
    ctx.strokeRect(60, 250, 480, 105);
  }

  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CARGO DIMENSIONS', 80, 276);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${Math.round(cmL)} × ${Math.round(cmW)} × ${Math.round(cmH)} cm`, 80, 308);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`(${inL} × ${inW} × ${inH} inches)`, 80, 334);

  // 4 Gates Specs Box
  const gates = [
    { label: 'Tailgate Aperture', val: `${selectedCar.aperture_width} × ${selectedCar.aperture_height} cm` },
    { label: 'Wheel Arch Width', val: `${selectedCar.wheel_arch_width} cm` },
    { label: 'Usable Boot Floor', val: `${seatsFolded ? selectedCar.floor_length_seats_folded : selectedCar.floor_length_seats_up} cm` },
    { label: 'Interior Roof Height', val: `${selectedCar.roof_height} cm` }
  ];

  ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  if (ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(60, 375, 480, 185, 12);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillRect(60, 375, 480, 185);
    ctx.strokeRect(60, 375, 480, 185);
  }

  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('VEHICLE BOOT CONSTRAINTS', 80, 401);

  gates.forEach((g, idx) => {
    const y = 431 + idx * 30;
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(g.label, 80, y);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(g.val, 510, y);
    ctx.textAlign = 'left';
  });

  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  ctx.fillStyle = '#475569';
  ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Verified on ${today} • Manufacturer CAD Specifications`, 60, 605);

  // Draw 3D Snapshot
  if (renderer && renderer.domElement) {
    try {
      if (scene && camera) renderer.render(scene, camera);
      const snapUrl = renderer.domElement.toDataURL('image/png');
      const snapImg = new Image();
      snapImg.onload = () => {
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        if (ctx.roundRect) {
          ctx.beginPath();
          ctx.roundRect(570, 114, 570, 446, 16);
          ctx.fill();
          ctx.stroke();
          ctx.clip();
        } else {
          ctx.fillRect(570, 114, 570, 446);
          ctx.strokeRect(570, 114, 570, 446);
        }
        ctx.drawImage(snapImg, 570, 114, 570, 446);
        ctx.restore();

        // 3D Badge Overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        if (ctx.roundRect) {
          ctx.beginPath();
          ctx.roundRect(586, 130, 160, 26, 6);
          ctx.fill();
        } else {
          ctx.fillRect(586, 130, 160, 26);
        }
        ctx.fillStyle = '#38bdf8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('3D SPATIAL SIMULATION', 598, 147);
      };
      snapImg.src = snapUrl;
    } catch (e) {
      console.warn('Could not export 3D image to pass:', e);
    }
  }
}


/* ==========================================================================
   ADVANCED FEATURES: VOLUME METER, ADVISORIES, COMPARE & CUSTOM CAR
   ========================================================================== */

function getCarBootLitres(car, seatsFolded) {
  if (!car) return 0;
  if (seatsFolded) {
    return Math.round((car.floor_length_seats_folded * car.wheel_arch_width * (car.roof_height * 0.85)) / 1000);
  } else {
    return Math.round((car.floor_length_seats_up * car.wheel_arch_width * (car.roof_height * 0.70)) / 1000);
  }
}

function updateVolumeCapacityMeter(rawL, rawW, rawH, seatsFolded) {
  if (!volumeCapacityCard) return;
  if (rawL <= 0 || rawW <= 0 || rawH <= 0 || !selectedCar) {
    volumeCapacityCard.style.display = 'none';
    return;
  }
  volumeCapacityCard.style.display = 'inline-flex';

  const singleLitres = Math.round((rawL * rawW * rawH) / 1000);
  const totalCargoLitres = singleLitres * itemQuantity;
  const bootLitres = getCarBootLitres(selectedCar, seatsFolded);

  const pct = bootLitres > 0 ? Math.round((totalCargoLitres / bootLitres) * 100) : 0;
  const clampedPct = Math.min(100, Math.max(0, pct));

  if (cargoVolumeVal) {
    cargoVolumeVal.textContent = itemQuantity > 1
      ? `${totalCargoLitres} L (${itemQuantity}×)`
      : `${totalCargoLitres} L`;
  }
  if (bootVolumeVal) {
    bootVolumeVal.textContent = `${bootLitres} L (${seatsFolded ? 'seats folded' : 'seats up'})`;
  }

  if (volumePercentBadge) {
    volumePercentBadge.textContent = `${pct}% full`;
    volumePercentBadge.className = 'volume-percent-badge ' + (pct > 100 ? 'overflow' : pct > 75 ? 'warn' : 'ok');
  }

  if (volumeMeterBar) {
    volumeMeterBar.style.width = `${clampedPct}%`;
    if (pct > 100) {
      volumeMeterBar.style.background = 'linear-gradient(90deg, #f59e0b, #ef4444)';
    } else if (pct > 75) {
      volumeMeterBar.style.background = 'linear-gradient(90deg, #10b981, #f59e0b)';
    } else {
      volumeMeterBar.style.background = 'linear-gradient(90deg, #3b82f6, #10b981)';
    }
  }

  if (volumeFooterTip) {
    const diff = bootLitres - totalCargoLitres;
    if (diff > 0) {
      volumeFooterTip.textContent = `~${diff} L remaining for bags, jackets & essentials`;
    } else if (diff === 0) {
      volumeFooterTip.textContent = `Exact 100% full capacity utilization`;
    } else {
      volumeFooterTip.textContent = `Cargo exceeds theoretical boot volume by ${Math.abs(diff)} L`;
    }
  }
}

function updateSafetyAdvisory(rawL, rawW, rawH) {
  if (!safetyAdvisoryCard) return;
  if (rawL <= 0 || rawW <= 0 || rawH <= 0) {
    safetyAdvisoryCard.style.display = 'none';
    return;
  }

  const activePreset = document.querySelector('.preset-btn.active');
  const presetName = activePreset ? (activePreset.dataset.name || activePreset.textContent || '').toLowerCase() : '';

  let advisory = null;

  if (presetName.includes('tv') || (rawL >= 120 && rawH >= 65 && rawW <= 25)) {
    advisory = {
      icon: '📺',
      title: 'Transporting Large Flat-Panel TVs',
      text: 'Avoid laying OLED/LED screens completely flat if possible. Road vibration causes unbacked large glass panels to crack under tension. Transport standing upright or wedged at an angle supported with blankets.'
    };
  } else if (presetName.includes('bike') || presetName.includes('bicycle') || (rawL >= 150 && rawH >= 85)) {
    advisory = {
      icon: '🚲',
      title: 'Bicycle Derailleur & Chain Protection',
      text: 'Always load bicycle with drivetrain (chain and gears) facing UP. Resting the rear derailleur on the car floor bends the hanger, ruining gear shifting. Protect boot fabric with a tarp.'
    };
  } else if (presetName.includes('wash') || presetName.includes('dryer') || (rawW >= 55 && rawW <= 70 && rawH >= 75 && rawH <= 95 && rawL >= 55 && rawL <= 70)) {
    advisory = {
      icon: '⚡',
      title: 'Washing Machine Transport Safety',
      text: 'Always install drum transit locking bolts before moving to prevent drum suspension damage. Empty residual pump filter water first. If laid on side, keep soap tray facing UP to protect electronics.'
    };
  } else if (presetName.includes('ikea') || presetName.includes('flat-pack') || (rawL >= 180 && rawW <= 45)) {
    advisory = {
      icon: '⚠️',
      title: 'Long Cargo Missile Hazard Advisory',
      text: 'When transporting long furniture flatpacks that bridge into the front cabin, tether them firmly using the boot floor lashing D-rings. Loose long heavy boards can slide forward under emergency braking.'
    };
  } else if (presetName.includes('dog') || presetName.includes('crate') || presetName.includes('pet')) {
    advisory = {
      icon: '🐾',
      title: 'Pet Crate Positioning & Airflow',
      text: 'Place pet crate flush against the rear seat backrest for deceleration crash safety. Ensure luggage does not block side ventilation slots, and never leave pets in an unventilated vehicle.'
    };
  } else if (presetName.includes('stroller') || presetName.includes('pram')) {
    advisory = {
      icon: '👶',
      title: 'Pram Wheels & Hatch Glass Clearance',
      text: 'Engage wheel locks so the chassis does not roll against the rear hatch glass while driving. Remove quick-release rear wheels if vertical aperture clearance is tight.'
    };
  } else if (itemQuantity > 1 || presetName.includes('2x') || presetName.includes('2×')) {
    advisory = {
      icon: '🧳',
      title: 'Multi-Item Weight Distribution',
      text: 'Load the heaviest items lowest and furthest forward against the seatbacks. This preserves the car’s natural center of gravity and prevents cargo shifting during cornering.'
    };
  }

  if (advisory) {
    if (advisoryIcon) advisoryIcon.textContent = advisory.icon;
    if (advisoryTitle) advisoryTitle.textContent = advisory.title;
    if (advisoryText) advisoryText.textContent = advisory.text;
    safetyAdvisoryCard.style.display = 'flex';
  } else {
    safetyAdvisoryCard.style.display = 'none';
  }
}

function updateBundleManifest(bundle) {
  const volBadge = document.getElementById('manifest-vol-badge');
  const itemsList = document.getElementById('manifest-items-list');
  if (!itemsList) return;

  let totalLitres = 0;
  itemsList.innerHTML = '';

  bundle.items.forEach(item => {
    const litres = Math.round((item.l * item.w * item.h) / 1000);
    totalLitres += litres;

    const row = document.createElement('div');
    row.className = 'manifest-item-row';
    const unitL = currentUnit === 'in' ? (item.l / 2.54).toFixed(0) : item.l;
    const unitW = currentUnit === 'in' ? (item.w / 2.54).toFixed(0) : item.w;
    const unitH = currentUnit === 'in' ? (item.h / 2.54).toFixed(0) : item.h;
    const u = currentUnit === 'in' ? 'in' : 'cm';

    row.innerHTML = `
      <span class="manifest-item-name">${escapeHtml(item.name)}</span>
      <span class="manifest-item-dims">${unitL} × ${unitW} × ${unitH} ${u} (${litres}L)</span>
    `;
    itemsList.appendChild(row);
  });

  if (volBadge) volBadge.textContent = `${totalLitres} L total`;
}

function evaluateBundleFitment(car, bundle, seatsFolded) {
  const floorLen = seatsFolded ? car.floor_length_seats_folded : car.floor_length_seats_up;
  const archW = car.wheel_arch_width;
  const roofH = car.roof_height;
  const bootLitres = getCarBootLitres(car, seatsFolded);

  let totalBundleLitres = 0;
  bundle.items.forEach(it => {
    totalBundleLitres += Math.round((it.l * it.w * it.h) / 1000);
  });

  let fits = true;
  let status = 'comfortable';
  let instruction = '';
  let requireFolded = false;

  if (bundle.id === 'airport-run') {
    fits = true;
    status = 'comfortable';
    instruction = `All 4 cabin bags fit neatly packed (2 on the floor and 2 stacked on top) within ${archW} cm arch width.`;
  } else if (bundle.id === 'family-holiday') {
    if (archW >= 96 && floorLen >= 85 && roofH >= 66) {
      fits = true;
      status = 'comfortable';
      instruction = `2 large suitcases fit side-by-side across the floor (${archW} cm width) with the folded pram resting securely on top.`;
    } else if (floorLen >= 75 && (archW >= 96 || roofH >= 66)) {
      fits = true;
      status = 'tight';
      instruction = `Fits, but clearance is snug against the tailgate glass. Load suitcases flat and angle the pram chassis forward.`;
    } else {
      if (!seatsFolded) {
        fits = false;
        requireFolded = true;
        instruction = `The 85 cm stroller length and twin suitcases exceed the seats-up boot depth (~${floorLen} cm). Fold the rear seats flat to fit everything!`;
      } else {
        fits = true;
        status = 'comfortable';
        instruction = `All family holiday items fit with room to spare once rear seats are folded flat (${floorLen} cm cargo depth).`;
      }
    }
  } else if (bundle.id === 'golf-weekend') {
    if (seatsFolded) {
      fits = true;
      status = 'comfortable';
      instruction = `Both 122 cm golf bags lie lengthwise side-by-side across the ${floorLen} cm folded cargo floor with duffels stowed behind.`;
    } else {
      const diagSpan = Math.sqrt(floorLen * floorLen + archW * archW);
      if (diagSpan >= 126) {
        fits = true;
        status = 'tight';
        instruction = `Golf bags fit angled diagonally corner-to-corner across the boot floor with duffels placed in the front corners.`;
      } else {
        fits = false;
        requireFolded = true;
        instruction = `122 cm golf cart bags exceed standard seats-up boot length (${floorLen} cm). Fold rear seats flat (or 60/40 split) to carry both bags!`;
      }
    }
  } else if (bundle.id === 'camping-weekend') {
    if (seatsFolded || bootLitres >= 420) {
      fits = true;
      status = 'comfortable';
      instruction = `Tent roll (75 cm) lays flush against seatbacks, cooler box (58 cm) sits flat on floor, and duffel bags tuck into side arches.`;
    } else if (bootLitres >= 350) {
      fits = true;
      status = 'tight';
      instruction = `Camping gear fits, but fills ~${Math.round((totalBundleLitres/bootLitres)*100)}% of boot volume. Stack duffels on top of cooler with care.`;
    } else {
      if (!seatsFolded) {
        fits = false;
        requireFolded = true;
        instruction = `Full camping setup exceeds standard boot volume. Fold rear seats flat for plenty of camping adventure room!`;
      } else {
        fits = true;
        status = 'comfortable';
        instruction = `All camping gear, tent, cooler, and duffels fit easily across the folded cargo floor.`;
      }
    }
  } else if (bundle.id === 'ikea-haul') {
    if (!seatsFolded) {
      fits = false;
      requireFolded = true;
      instruction = `The 205 cm IKEA Billy bookcase box cannot fit with rear seats up (${floorLen} cm floor). Rear seats must be folded flat!`;
    } else {
      if (floorLen >= 165 || car.body_type === 'estate' || car.body_type === 'suv') {
        fits = true;
        status = 'comfortable';
        instruction = `Flat-pack desk lies flat on the cargo floor; 205 cm Billy bookcase bridges forward over folded seatbacks into front console area.`;
      } else {
        fits = true;
        status = 'tight';
        instruction = `Fits with seats folded, but the 205 cm bookcase will need to bridge between the front bucket seats toward the dashboard.`;
      }
    }
  }

  return {
    bundle,
    fits,
    status,
    requireFolded,
    instruction,
    totalLitres: totalBundleLitres,
    bootLitres,
    seatsFolded
  };
}

function setCarPaintColor(hex) {
  currentCarPaintColor = hex;
  const dot = document.getElementById('paint-dot-preview');
  if (dot) dot.style.background = hex;
  paintSwatches.forEach(swatch => {
    swatch.classList.toggle('active', swatch.dataset.color.toLowerCase() === hex.toLowerCase());
  });
  if (car3DGroup) {
    const targetColor = new THREE.Color(hex);
    car3DGroup.traverse(child => {
      if (child.isMesh && child.material && child.material.userData && child.material.userData.isBodyPaint) {
        child.material.color.set(targetColor);
      }
    });
    requestRender();
  }
}

function openCompareModal() {
  if (!compareModal) return;
  compareModal.classList.add('open', 'active');
  compareModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const carAIdx = vehicles.findIndex(v => v.id === selectedCar.id);
  let carBIdx = carAIdx === 0 ? 1 : 0;
  const altIdx = vehicles.findIndex(v => v.id !== selectedCar.id && (v.body_type !== selectedCar.body_type || v.name.includes('BMW') || v.name.includes('Tesla')));
  if (altIdx >= 0) carBIdx = altIdx;

  if (compareSelectA) {
    compareSelectA.innerHTML = buildGroupedCarOptionsHtml(vehicles, selectedCar ? selectedCar.id : '');
    compareSelectA.value = String(carAIdx >= 0 ? carAIdx : 0);
  }
  if (compareSearchB) {
    compareSearchB.value = '';
  }
  if (compareSelectB) {
    const carB = vehicles[carBIdx] || vehicles[0];
    compareSelectB.innerHTML = buildGroupedCarOptionsHtml(vehicles, carB ? carB.id : '');
    compareSelectB.value = String(carBIdx);
  }

  renderCompareModal();
}

function filterCompareSelectB(queryText) {
  if (!compareSelectB) return;
  const currentBIdx = parseInt(compareSelectB.value, 10);
  const currentB = !isNaN(currentBIdx) ? vehicles[currentBIdx] : null;
  const filtered = queryText ? vehicles.filter(c => matchesCarQuery(c, queryText)) : vehicles;
  if (filtered.length === 0) {
    compareSelectB.innerHTML = '<option value="" disabled selected>No matching cars</option>';
    return;
  }
  const targetCar = (currentB && filtered.some(c => c.id === currentB.id)) ? currentB : filtered[0];
  const targetIdx = vehicles.indexOf(targetCar);
  compareSelectB.innerHTML = buildGroupedCarOptionsHtml(filtered, targetCar.id);
  compareSelectB.value = String(targetIdx);
  renderCompareModal();
}

function closeCompareModal() {
  if (!compareModal) return;
  compareModal.classList.remove('open', 'active');
  compareModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderCompareModal() {
  if (!compareCardsGrid || !compareSelectA || !compareSelectB) return;

  const idxA = parseInt(compareSelectA.value, 10) || 0;
  const idxB = parseInt(compareSelectB.value, 10) || 0;

  const carA = vehicles[idxA] || vehicles[0];
  const carB = vehicles[idxB] || vehicles[1] || vehicles[0];

  const inputL = parseFloat(cargoLengthInput.value) || 0;
  const inputW = parseFloat(cargoWidthInput.value) || 0;
  const inputH = parseFloat(cargoHeightInput.value) || 0;
  const rawL = currentUnit === 'in' ? inputL * 2.54 : inputL;
  const rawW = currentUnit === 'in' ? inputW * 2.54 : inputW;
  const rawH = currentUnit === 'in' ? inputH * 2.54 : inputH;

  const seatsFolded = foldSeatsCheckbox.checked;

  const outcomeA = solveAllFitmentAngles(carA, rawL, rawW, rawH, seatsFolded, itemQuantity);
  const outcomeB = solveAllFitmentAngles(carB, rawL, rawW, rawH, seatsFolded, itemQuantity);

  const statusA = outcomeA.optimal.status;
  const statusB = outcomeB.optimal.status;

  const bootLitresA = getCarBootLitres(carA, seatsFolded);
  const bootLitresB = getCarBootLitres(carB, seatsFolded);

  const renderBadge = (status) => {
    if (status === 'comfortable') return '<span class="status-badge fits-ok">✓ Fits Comfortably</span>';
    if (status === 'tight') return '<span class="status-badge fits-tight">⚠️ Tight Fit</span>';
    if (status === 'angled') return '<span class="status-badge fits-angled">📐 Fits Angled</span>';
    return '<span class="status-badge fits-no">✕ Won\'t Fit</span>';
  };

  const renderCard = (car, outcome, bootLitres, isPrimary, carIdx) => {
    const floorLen = seatsFolded ? car.floor_length_seats_folded : car.floor_length_seats_up;

    return `
      <div class="compare-card ${isPrimary ? 'primary' : ''}">
        <div class="compare-card-header">
          <div class="compare-card-title-row">
            <span class="compare-role-tag">${isPrimary ? 'Primary Selection' : 'Challenger'}</span>
            <span class="compare-body-badge">${escapeHtml(car.body_type.toUpperCase())}</span>
          </div>
          <h3 class="compare-car-name">${escapeHtml(car.name)}</h3>
          <div class="compare-fit-status-row">
            ${renderBadge(outcome.optimal.status)}
            <span class="compare-litres-badge">${bootLitres} Litres</span>
          </div>
        </div>

        <div class="compare-spec-rows">
          <div class="compare-spec-row">
            <span class="spec-label">Floor Length (${seatsFolded ? 'Folded' : 'Up'}):</span>
            <strong class="spec-val">${floorLen} cm</strong>
          </div>
          <div class="compare-spec-row">
            <span class="spec-label">Wheel Arch Width:</span>
            <strong class="spec-val">${car.wheel_arch_width} cm</strong>
          </div>
          <div class="compare-spec-row">
            <span class="spec-label">Interior Roof Height:</span>
            <strong class="spec-val">${car.roof_height} cm</strong>
          </div>
          <div class="compare-spec-row">
            <span class="spec-label">Tailgate Aperture:</span>
            <strong class="spec-val">${car.aperture_width} × ${car.aperture_height} cm</strong>
          </div>
          <div class="compare-spec-row">
            <span class="spec-label">Fitment Strategy:</span>
            <strong class="spec-val">${escapeHtml(outcome.optimal.heading)}</strong>
          </div>
        </div>

        <button type="button" class="btn-compare-select-car pass-action-btn ${isPrimary ? 'primary' : ''}" data-car-idx="${carIdx}">
          ${isPrimary ? '✓ Currently Loaded' : 'Switch To This Car'}
        </button>
      </div>
    `;
  };

  compareCardsGrid.innerHTML = `
    ${renderCard(carA, outcomeA, bootLitresA, carA.id === selectedCar.id, idxA)}
    ${renderCard(carB, outcomeB, bootLitresB, carB.id === selectedCar.id, idxB)}
  `;

  compareCardsGrid.querySelectorAll('.btn-compare-select-car').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetIdx = parseInt(btn.dataset.carIdx, 10);
      if (!isNaN(targetIdx) && vehicles[targetIdx]) {
        closeCompareModal();
        selectCarById(vehicles[targetIdx].id);
        showToast(`Loaded ${selectedCar.name}`);
      }
    });
  });

  if (compareWinnerText) {
    const aFits = statusA !== 'colliding';
    const bFits = statusB !== 'colliding';
    const safeNameA = escapeHtml(carA.name);
    const safeNameB = escapeHtml(carB.name);

    if (aFits && !bFits) {
      compareWinnerText.innerHTML = `<strong>${safeNameA} Wins:</strong> Successfully fits your cargo, whereas ${safeNameB} cannot fit it without overhang.`;
    } else if (!aFits && bFits) {
      compareWinnerText.innerHTML = `<strong>${safeNameB} Wins:</strong> Successfully accommodates this item! ${safeNameA} is too small.`;
    } else if (aFits && bFits) {
      const volDiff = bootLitresA - bootLitresB;
      const floorDiff = (seatsFolded ? carA.floor_length_seats_folded : carA.floor_length_seats_up) -
                        (seatsFolded ? carB.floor_length_seats_folded : carB.floor_length_seats_up);
      if (volDiff > 0) {
        compareWinnerText.innerHTML = `<strong>Both vehicles fit!</strong> ${safeNameA} offers <strong>+${volDiff} L</strong> more boot capacity and <strong>${floorDiff >= 0 ? '+' : ''}${floorDiff} cm</strong> floor length.`;
      } else if (volDiff < 0) {
        compareWinnerText.innerHTML = `<strong>Both vehicles fit!</strong> ${safeNameB} offers <strong>+${Math.abs(volDiff)} L</strong> more boot capacity and <strong>${-floorDiff >= 0 ? '+' : ''}${-floorDiff} cm</strong> floor length.`;
      } else {
        compareWinnerText.innerHTML = `<strong>Both vehicles fit equally well!</strong> Identical calculated boot capacity.`;
      }
    } else {
      compareWinnerText.innerHTML = `<strong>Neither vehicle fits this cargo</strong> in current seats configuration. Try checking with seats folded flat or test another vehicle.`;
    }
  }
}

function renderSavedCustomCars() {
  if (!savedCustomCarsSection || !savedCustomCarsList) return;
  const customList = vehicles.filter(v => v.is_custom);
  if (customList.length === 0) {
    savedCustomCarsSection.hidden = true;
    savedCustomCarsList.innerHTML = '';
    return;
  }

  savedCustomCarsSection.hidden = false;
  savedCustomCarsList.innerHTML = customList.map(car => `
    <div class="saved-custom-car-row">
      <div class="saved-custom-car-info">
        <span class="saved-custom-car-name">${escapeHtml(car.name)}</span>
        <span class="saved-custom-car-meta">${escapeHtml(car.body_type)} • ${car.floor_length_seats_up}/${car.floor_length_seats_folded} cm</span>
      </div>
      <div class="saved-custom-car-actions">
        <button type="button" class="saved-custom-load-btn" data-car-id="${escapeHtml(car.id)}">Load</button>
        <button type="button" class="saved-custom-del-btn" data-car-id="${escapeHtml(car.id)}" aria-label="Delete ${escapeHtml(car.name)}">Delete</button>
      </div>
    </div>
  `).join('');

  savedCustomCarsList.querySelectorAll('.saved-custom-load-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      closeCustomCarModal();
      selectCarById(btn.dataset.carId);
      showToast(`Loaded ${selectedCar.name}`);
    });
  });

  savedCustomCarsList.querySelectorAll('.saved-custom-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteCustomCar(btn.dataset.carId);
    });
  });
}

function deleteCustomCar(carId) {
  const idx = vehicles.findIndex(v => v.id === carId && v.is_custom);
  if (idx < 0) return;
  const removed = vehicles[idx];
  vehicles.splice(idx, 1);

  try {
    const existing = localStorage.getItem('wib_custom_cars');
    if (existing) {
      const parsed = JSON.parse(existing);
      if (Array.isArray(parsed)) {
        const next = parsed.filter(c => c.id !== carId);
        localStorage.setItem('wib_custom_cars', JSON.stringify(next));
      }
    }
  } catch (err) {
    console.warn('Failed updating wib_custom_cars in localStorage:', err);
  }

  fleetCache = { key: null, data: null, counts: null };
  updateDynamicCarCountUI();

  if (selectedCar && selectedCar.id === carId) {
    const fallback = vehicles.find(v => v.id === 'vw-golf-mk8') || vehicles[0];
    selectedCar = fallback;
  }

  populateCarSelect(activeCarBodyFilter, '');
  if (carSelect && selectedCar) {
    const nextIdx = vehicles.indexOf(selectedCar);
    if (nextIdx >= 0) carSelect.value = String(nextIdx);
  }
  renderSavedCustomCars();
  evaluateFitment();
  showToast(`Deleted "${removed.name}"`);
}

function openCustomCarModal(prefillName = '') {
  if (!customCarModal) return;
  renderSavedCustomCars();
  customCarModal.classList.add('open', 'active');
  customCarModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const nameInput = document.getElementById('custom-car-name');
  if (nameInput) {
    if (typeof prefillName === 'string' && prefillName.trim()) {
      nameInput.value = prefillName.trim();
    }
    setTimeout(() => nameInput.focus(), 100);
  }
}

function closeCustomCarModal() {
  if (!customCarModal) return;
  customCarModal.classList.remove('open', 'active');
  customCarModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function handleCustomCarSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById('custom-car-name');
  const bodyInput = document.getElementById('custom-car-body');
  const floorUpInput = document.getElementById('custom-floor-up');
  const floorFoldedInput = document.getElementById('custom-floor-folded');
  const archWidthInput = document.getElementById('custom-arch-width');
  const roofHeightInput = document.getElementById('custom-roof-height');
  const apWidthInput = document.getElementById('custom-ap-width');
  const apHeightInput = document.getElementById('custom-ap-height');

  const name = (nameInput.value || '').trim() || 'Custom Vehicle';
  const body_type = bodyInput.value || 'hatchback';
  const floor_length_seats_up = parseFloat(floorUpInput.value) || 78;
  const floor_length_seats_folded = parseFloat(floorFoldedInput.value) || 150;
  const wheel_arch_width = parseFloat(archWidthInput.value) || 101;
  const roof_height = parseFloat(roofHeightInput.value) || 72;
  const aperture_width = parseFloat(apWidthInput.value) || 102;
  const aperture_height = parseFloat(apHeightInput.value) || 68;

  const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;

  const customCar = normalizeCar({
    id,
    name: `${name} (Custom)`,
    make: 'Custom Vehicles',
    body_type,
    overall_length: Math.max(420, floor_length_seats_folded + 270),
    overall_width: wheel_arch_width + 80,
    overall_height: roof_height + 75,
    wheelbase: Math.max(250, floor_length_seats_folded + 105),
    floor_length_seats_up,
    floor_length_seats_folded,
    wheel_arch_width,
    roof_height,
    aperture_width,
    aperture_height,
    rake_angle_deg: body_type === 'estate' ? 22 : body_type === 'suv' ? 26 : body_type === 'saloon' ? 47 : 29.5
  });
  customCar.is_custom = true;

  try {
    let saved = [];
    const existing = localStorage.getItem('wib_custom_cars');
    if (existing) saved = JSON.parse(existing);
    if (!Array.isArray(saved)) saved = [];
    saved.unshift(customCar);
    localStorage.setItem('wib_custom_cars', JSON.stringify(saved));
  } catch (err) {
    console.warn('Failed saving custom car to localStorage:', err);
  }

  vehicles.unshift(customCar);
  fleetCache = { key: null, data: null, counts: null };
  updateDynamicCarCountUI();

  activeCarBodyFilter = 'all';
  carPills.forEach(p => p.classList.toggle('active', p.dataset.body === 'all'));
  carSelect.innerHTML = buildGroupedCarOptionsHtml(vehicles, id);
  const newIdx = vehicles.findIndex(v => v.id === id);
  carSelect.value = String(newIdx >= 0 ? newIdx : 0);
  selectedCar = customCar;

  closeCustomCarModal();
  customCarForm.reset();
  evaluateFitment();
  showToast(`🎉 Custom car "${customCar.name}" added & loaded!`);
}

function attachEvents() {

  // More Presets Collapsible Drawer
  const btnTogglePresets = document.getElementById('btn-toggle-presets');
  const presetsMoreDrawer = document.getElementById('presets-more-drawer');
  const btnMorePresetsText = document.getElementById('btn-more-presets-text');
  if (btnTogglePresets && presetsMoreDrawer) {
    btnTogglePresets.addEventListener('click', () => {
      const isCollapsed = presetsMoreDrawer.classList.toggle('collapsed');
      if (btnMorePresetsText) {
        btnMorePresetsText.textContent = isCollapsed ? '+ 7 more items ▾' : '▴ Fewer items';
      }
    });
  }

  // Floating Paint Swatches Dropdown Toggle
  const btnTogglePaint = document.getElementById('btn-toggle-paint');
  const paintDropdown = document.getElementById('paint-swatch-dropdown');
  if (btnTogglePaint && paintDropdown) {
    btnTogglePaint.addEventListener('click', (e) => {
      e.stopPropagation();
      paintDropdown.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!paintDropdown.contains(e.target)) {
        paintDropdown.classList.remove('open');
      }
    });
  }


  // Multi-Item Quantity Multiplier (1x, 2x, 3x)
  qtyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      qtyButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      itemQuantity = parseInt(btn.dataset.qty, 10) || 1;
      evaluateFitment();
    });
  });

  // 3D Vehicle Paint Color Swatches
  paintSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      setCarPaintColor(swatch.dataset.color);
    });
  });

  // Car vs Car Comparison Modal
  if (btnOpenCompare) {
    btnOpenCompare.addEventListener('click', openCompareModal);
  }
  if (btnCloseCompareModal) {
    btnCloseCompareModal.addEventListener('click', closeCompareModal);
  }
  if (compareModalBackdrop) {
    compareModalBackdrop.addEventListener('click', closeCompareModal);
  }
  if (compareSelectA) {
    compareSelectA.addEventListener('change', renderCompareModal);
  }
  if (compareSelectB) {
    compareSelectB.addEventListener('change', renderCompareModal);
  }
  if (compareSearchB) {
    compareSearchB.addEventListener('input', debounce((e) => {
      filterCompareSelectB(e.target.value);
    }, 100));
  }

  // Custom Car Builder Modal
  if (btnOpenCustomCar) {
    btnOpenCustomCar.addEventListener('click', () => openCustomCarModal(''));
  }
  if (btnCloseCustomCarModal) {
    btnCloseCustomCarModal.addEventListener('click', closeCustomCarModal);
  }
  if (btnCancelCustomCar) {
    btnCancelCustomCar.addEventListener('click', closeCustomCarModal);
  }
  if (customCarBackdrop) {
    customCarBackdrop.addEventListener('click', closeCustomCarModal);
  }
  if (customCarForm) {
    customCarForm.addEventListener('submit', handleCustomCarSubmit);
  }

  // Unit Toggle (cm / in)
  unitButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      switchUnit(btn.dataset.unit);
    });
  });

  // Preset Category Tabs
  presetCategoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterPresetCategories(btn.dataset.cat);
    });
  });

  // Car Body-Type Filter Chips
  carPills.forEach(pill => {
    pill.addEventListener('click', () => {
      carPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      populateCarSelect(pill.dataset.body, carSearchInput ? carSearchInput.value : '');
    });
  });

  // Car Search Combobox (filters dropdown without rebuilding 3D on every keystroke)
  if (carSearchInput) {
    const onSearchInput = debounce((val) => {
      renderCarSearchDropdown(val);
    }, 80);

    carSearchInput.addEventListener('input', (e) => {
      if (btnClearCarSearch) {
        btnClearCarSearch.style.display = e.target.value.trim() ? 'block' : 'none';
      }
      onSearchInput(e.target.value);
    });

    carSearchInput.addEventListener('focus', () => {
      if (carSearchInput.value.trim()) {
        renderCarSearchDropdown(carSearchInput.value);
      }
    });

    carSearchInput.addEventListener('keydown', (e) => {
      if (!carSearchResults || carSearchResults.hidden) return;
      const options = carSearchResults.querySelectorAll('.car-search-option');
      if (e.key === 'Escape') {
        closeCarSearchDropdown();
        return;
      }
      if (options.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        carSearchDropdownIndex = (carSearchDropdownIndex + 1) % options.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        carSearchDropdownIndex = (carSearchDropdownIndex - 1 + options.length) % options.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = carSearchMatchedList[Math.max(0, carSearchDropdownIndex)];
        if (chosen) {
          selectCarById(chosen.id);
          carSearchInput.value = '';
          if (btnClearCarSearch) btnClearCarSearch.style.display = 'none';
          closeCarSearchDropdown();
        }
        return;
      } else {
        return;
      }

      options.forEach((opt, i) => {
        const isFocus = i === carSearchDropdownIndex;
        opt.classList.toggle('focused', isFocus);
        opt.setAttribute('aria-selected', isFocus ? 'true' : 'false');
        if (isFocus) opt.scrollIntoView({ block: 'nearest' });
      });
    });

    document.addEventListener('click', (e) => {
      const wrap = carSearchInput.closest('.car-search-wrap');
      if (wrap && !wrap.contains(e.target)) {
        closeCarSearchDropdown();
      }
    });
  }

  if (btnClearCarSearch) {
    btnClearCarSearch.addEventListener('click', () => {
      if (carSearchInput) carSearchInput.value = '';
      btnClearCarSearch.style.display = 'none';
      closeCarSearchDropdown();
      if (carSearchInput) carSearchInput.focus();
    });
  }

  if (btnResetFilters) {
    btnResetFilters.addEventListener('click', () => {
      if (carSearchInput) carSearchInput.value = '';
      closeCarSearchDropdown();
      carPills.forEach(p => p.classList.toggle('active', p.dataset.body === 'all'));
      populateCarSelect('all', '');
    });
  }

  // Fleet Matcher Modal Events
  if (btnFleetCheck) {
    btnFleetCheck.addEventListener('click', openFleetModal);
  }
  if (btnOpenFleetPrompt) {
    btnOpenFleetPrompt.addEventListener('click', openFleetModal);
  }
  if (btnCloseFleetModal) {
    btnCloseFleetModal.addEventListener('click', closeFleetModal);
  }
  if (fleetModalBackdrop) {
    fleetModalBackdrop.addEventListener('click', closeFleetModal);
  }
  if (fleetSearchInput) {
    fleetSearchInput.addEventListener('input', debounce(() => {
      renderFleetModal();
    }, 100));
  }
  if (fleetBodyFilter) {
    fleetBodyFilter.addEventListener('change', renderFleetModal);
  }

  fleetTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      fleetTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFleetFilter = tab.dataset.fleetFilter;
      renderFleetModal();
    });
  });

  // Fitment Pass Export Modal Events
  if (btnExportPass) {
    btnExportPass.addEventListener('click', openPassModal);
  }
  if (btnClosePassModal) {
    btnClosePassModal.addEventListener('click', closePassModal);
  }
  if (passModalBackdrop) {
    passModalBackdrop.addEventListener('click', closePassModal);
  }

  if (btnDownloadPass && fitmentPassCanvas) {
    btnDownloadPass.addEventListener('click', () => {
      const link = document.createElement('a');
      const safeCar = (selectedCar.name || 'car').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      link.download = `will-it-fit-pass-${safeCar}.png`;
      link.href = fitmentPassCanvas.toDataURL('image/png');
      link.click();
      showToast('Fitment Pass downloaded!');
    });
  }

  if (btnCopyPass && fitmentPassCanvas) {
    btnCopyPass.addEventListener('click', () => {
      fitmentPassCanvas.toBlob(blob => {
        if (!blob) return;
        if (navigator.clipboard && navigator.clipboard.write) {
          navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
            .then(() => showToast('Fitment Pass copied to clipboard!'))
            .catch(() => showToast('Could not copy image automatically. Use Download button.'));
        } else {
          showToast('Clipboard image copying not supported on this browser.');
        }
      });
    });
  }

  if (btnSharePass && fitmentPassCanvas) {
    btnSharePass.addEventListener('click', () => {
      fitmentPassCanvas.toBlob(blob => {
        if (blob && navigator.share && navigator.canShare && navigator.canShare({ files: [new File([blob], 'pass.png', { type: 'image/png' })] })) {
          const file = new File([blob], 'fitment-pass.png', { type: 'image/png' });
          navigator.share({
            title: `Will It Fit In The Boot? — ${selectedCar.name}`,
            text: `Checking if my cargo fits in the ${selectedCar.name}!`,
            files: [file]
          }).catch(() => {});
        } else if (navigator.share) {
          navigator.share({
            title: `Will It Fit In The Boot? — ${selectedCar.name}`,
            text: `Check fitment for ${selectedCar.name} on willitfitintheboot.co.uk`,
            url: window.location.href
          }).catch(() => {});
        } else {
          navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('Page link copied to clipboard!');
          });
        }
      });
    });
  }

  // Close modals on Esc key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFleetModal();
      closePassModal();
      closeCompareModal();
      closeCustomCarModal();
    }
  });

  const debouncedEvaluateFitment = debounce(evaluateFitment, 120);
  [cargoLengthInput, cargoWidthInput, cargoHeightInput].forEach(input => {
    input.addEventListener('input', () => {
      clearActivePresets();
      manualAngleSliderValue = null;
      userExplicitSeatToggle = false;
      debouncedEvaluateFitment();
    });
  });

  carSelect.addEventListener('change', (e) => {
    const selectedIdx = parseInt(e.target.value, 10);
    if (!isNaN(selectedIdx) && vehicles[selectedIdx]) {
      selectedCar = vehicles[selectedIdx];
    } else {
      selectedCar = vehicles[0];
    }
    manualAngleSliderValue = null;
    userExplicitSeatToggle = false;
    updatePageSeoMetadata(selectedCar, true);
    evaluateFitment();
  });

    // Load Mode Switcher (Single Item vs Trip Bundles)
  loadModeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      loadModeTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeLoadMode = tab.dataset.mode;

      if (activeLoadMode === 'bundle') {
        if (singleItemContainer) singleItemContainer.style.display = 'none';
        if (bundlesContainer) bundlesContainer.style.display = 'flex';
        if (qtyToggleWrap) qtyToggleWrap.style.display = 'none';
      } else {
        if (singleItemContainer) singleItemContainer.style.display = 'flex';
        if (bundlesContainer) bundlesContainer.style.display = 'none';
        if (qtyToggleWrap) qtyToggleWrap.style.display = 'flex';
      }
      userExplicitSeatToggle = false;
      evaluateFitment();
    });
  });

  // Bundle Selection Buttons
  bundleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      bundleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeBundleId = btn.dataset.bundle;
      userExplicitSeatToggle = false;
      evaluateFitment();
    });
  });

  foldSeatsCheckbox.addEventListener('change', () => {
    userExplicitSeatToggle = true;
    manualAngleSliderValue = null;
    evaluateFitment();
  });

  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      clearActivePresets();
      btn.classList.add('active');
      const cmL = parseFloat(btn.dataset.length) || 70;
      const cmW = parseFloat(btn.dataset.width) || 48;
      const cmH = parseFloat(btn.dataset.height) || 28;

      if (currentUnit === 'in') {
        cargoLengthInput.value = (cmL / 2.54).toFixed(1);
        cargoWidthInput.value = (cmW / 2.54).toFixed(1);
        cargoHeightInput.value = (cmH / 2.54).toFixed(1);
      } else {
        cargoLengthInput.value = cmL;
        cargoWidthInput.value = cmW;
        cargoHeightInput.value = cmH;
      }
      manualAngleSliderValue = null;
      userExplicitSeatToggle = false;
      evaluateFitment();
    });
  });

  camButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      camButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      snapCamera(btn.dataset.view);
    });
  });

  if (btnXRayToggle) {
    btnXRayToggle.addEventListener('click', () => {
      xRayMode = xRayMode < 0.85 ? 1.0 : 0.70;
      const isGhost = xRayMode < 0.85;
      btnXRayToggle.textContent = isGhost ? '🚗 Solid Paint' : '👁️ See Inside';
      btnXRayToggle.classList.toggle('active', isGhost);
      applyXRayMode(isGhost);
    });
  }

  if (btnToggleAdvanced && advancedControlsPanel) {
    btnToggleAdvanced.addEventListener('click', () => {
      const isCollapsed = advancedControlsPanel.classList.toggle('collapsed');
      btnToggleAdvanced.innerHTML = isCollapsed
        ? '<span>⚙️ Tilt ▾</span>'
        : '<span>⚙️ Hide Tilt ▴</span>';
      btnToggleAdvanced.classList.toggle('active', !isCollapsed);
    });
  }

  if (btnBootToggle) {
    btnBootToggle.addEventListener('click', () => {
      isTailgateOpen = !isTailgateOpen;
      btnBootToggle.classList.toggle('active', isTailgateOpen);
      btnBootToggle.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align: -1px; margin-right: 3px;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        Boot: ${isTailgateOpen ? 'Open' : 'Closed'}
      `;
      targetTailgateAngle = isTailgateOpen ? getOpenTailgateAngle(selectedCar ? selectedCar.body_type : 'hatchback') : 0;
      if (bootInteriorLight) {
        bootInteriorLight.intensity = isTailgateOpen ? 2.4 : 0.6;
      }
      requestRender();
    });
  }

  // Strategy Mode Pills
  strategyPills.forEach(pill => {
    pill.addEventListener('click', () => {
      strategyPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeAngleMode = pill.dataset.angleMode;
      manualAngleSliderValue = null; // Clear manual override to load mode's optimal angle
      if (activeAngleMode === 'ingress') {
        snapCamera('ingress');
        camButtons.forEach(b => b.classList.toggle('active', b.dataset.view === 'ingress'));
      }
      evaluateFitment();
    });
  });

  // Angle Slider
  if (customAngleSlider) {
    customAngleSlider.addEventListener('input', (e) => {
      manualAngleSliderValue = parseFloat(e.target.value) || 0;
      if (angleValueBadge) angleValueBadge.textContent = `${Math.round(manualAngleSliderValue)}°`;
      if (activeAngleMode === 'auto' || activeAngleMode === 'flat') {
        if (manualAngleSliderValue > 0) {
          activeAngleMode = 'pitch';
          strategyPills.forEach(p => p.classList.toggle('active', p.dataset.angleMode === 'pitch'));
        }
      }
      evaluateFitment();
    });
  }

  // Quick Angle Ticks
  tickButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = parseFloat(btn.dataset.tick) || 0;
      manualAngleSliderValue = val;
      if (customAngleSlider) customAngleSlider.value = val;
      if (angleValueBadge) angleValueBadge.textContent = `${val}°`;
      if (val === 0) {
        activeAngleMode = 'flat';
        strategyPills.forEach(p => p.classList.toggle('active', p.dataset.angleMode === 'flat'));
      } else if (activeAngleMode === 'auto' || activeAngleMode === 'flat') {
        activeAngleMode = 'pitch';
        strategyPills.forEach(p => p.classList.toggle('active', p.dataset.angleMode === 'pitch'));
      }
      evaluateFitment();
    });
  });

  // Ingress Loading Simulation Button
  if (btnSimulateIngress) {
    btnSimulateIngress.addEventListener('click', () => {
      toggleIngressSimulation();
    });
  }

  // Share Direct Fitment Link Button
  if (btnShareLink) {
    btnShareLink.addEventListener('click', () => {
      const shareUrl = new URL(window.location.origin + window.location.pathname);
      if (selectedCar && selectedCar.id) {
        shareUrl.searchParams.set('car', selectedCar.id);
      }
      if (activeLoadMode === 'bundle') {
        shareUrl.searchParams.set('mode', 'bundle');
        shareUrl.searchParams.set('bundle', activeBundleId);
      } else {
        shareUrl.searchParams.set('l', cargoLengthInput.value || 0);
        shareUrl.searchParams.set('w', cargoWidthInput.value || 0);
        shareUrl.searchParams.set('h', cargoHeightInput.value || 0);
        if (currentUnit !== 'cm') {
          shareUrl.searchParams.set('unit', currentUnit);
        }
        if (itemQuantity > 1) {
          shareUrl.searchParams.set('qty', String(itemQuantity));
        }
      }
      shareUrl.searchParams.set('seats', foldSeatsCheckbox.checked ? 'down' : 'up');

      const urlString = shareUrl.toString();
      trackEvent('share_link', { car: selectedCar ? selectedCar.id : '', mode: activeLoadMode });
      try {
        window.history.replaceState({}, '', shareUrl.search);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlString).then(() => {
            showToast('🔗 Direct fitment link copied to clipboard!');
          }).catch(() => {
            prompt('Copy this fitment link:', urlString);
          });
        } else {
          prompt('Copy this fitment link:', urlString);
        }
      } catch (err) {
        prompt('Copy this fitment link:', urlString);
      }
    });
  }

  window.addEventListener('resize', onWindowResize);
}

function clearActivePresets() {
  presetButtons.forEach(btn => btn.classList.remove('active'));
}

function highlightPreset(l, w, h) {
  presetButtons.forEach(btn => {
    if (btn.dataset.length === String(l) && btn.dataset.width === String(w) && btn.dataset.height === String(h)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function getUniqueRotations(l, w, h) {
  const perms = [
    [l, w, h],
    [l, h, w],
    [w, l, h],
    [w, h, l],
    [h, l, w],
    [h, w, l]
  ];
  const seen = new Set();
  const unique = [];
  perms.forEach(([dimL, dimW, dimH]) => {
    const key = `${dimL}-${dimW}-${dimH}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push({ l: dimL, w: dimW, h: dimH });
    }
  });
  return unique;
}

/**
 * Comprehensive Multi-Angle Loading & Aperture Ingress Solver
 */
function checkApertureIngress(rot, apW, apH) {
  // Check direct flat entry
  if (rot.w <= apW && rot.h <= apH) {
    return {
      direct: true,
      canEnter: true,
      rollAngle: 0,
      margin: Math.min(apW - rot.w, apH - rot.h)
    };
  }

  // Check if angling / rolling the item diagonally allows entry through tailgate aperture
  let bestRoll = null;
  for (let deg = 1; deg <= 89; deg++) {
    const rad = (deg * Math.PI) / 180;
    const projW = (rot.w * Math.cos(rad)) + (rot.h * Math.sin(rad));
    const projH = (rot.w * Math.sin(rad)) + (rot.h * Math.cos(rad));

    if (projW <= apW && projH <= apH) {
      const margin = Math.min(apW - projW, apH - projH);
      if (!bestRoll || margin > bestRoll.margin) {
        bestRoll = { deg, margin, projW, projH };
      }
    }
  }

  if (bestRoll) {
    return {
      direct: false,
      canEnter: true,
      rollAngle: bestRoll.deg,
      margin: bestRoll.margin,
      projW: bestRoll.projW,
      projH: bestRoll.projH
    };
  }

  return {
    direct: false,
    canEnter: false,
    rollAngle: 0,
    margin: Math.min(apW - rot.w, apH - rot.h)
  };
}

/**
 * Calculates realistic usable cargo length at a given height above the cargo floor.
 * Real vehicle tailgates have a vertical lower steel panel up to the beltline (waistline).
 * Rake angle (forward slope of rear windscreen glass) only intrudes above the beltline.
 * Additionally, folding rear seats down provides extra forward clearance buffer.
 */
function calculateUsableLength(floorLength, heightAboveFloor, tanRake, seatsFolded, roofHeight) {
  const beltH = Math.min(24, roofHeight * 0.35); // Lower tailgate vertical panel height above boot floor
  const fwdBuffer = seatsFolded ? 14 : 0; // Forward buffer into folded seatback / footwell area
  const rakeIntrusion = Math.max(0, heightAboveFloor - beltH) * tanRake;
  return Math.max(20, (floorLength + fwdBuffer) - rakeIntrusion);
}

function solveAllFitmentAngles(car, rawL, rawW, rawH, seatsFolded, itemQty = 1) {
  const floorLength = seatsFolded ? car.floor_length_seats_folded : car.floor_length_seats_up;
  const archWidth = car.wheel_arch_width;
  const roofHeight = car.roof_height;
  const apWidth = car.aperture_width;
  const apHeight = car.aperture_height;
  const rakeRad = (car.rake_angle_deg * Math.PI) / 180;
  const tanRake = Math.tan(rakeRad);
  const cabinWidth = car.overall_width * 0.82;
  const beltH = Math.min(24, roofHeight * 0.35);
  const fwdBuffer = 0; // Never allow virtual forward penetration beyond the seatback datum

  const rotations = getUniqueRotations(rawL, rawW, rawH);

  let bestFlat = null;
  let bestPitch = null;
  let bestYaw = null;
  let bestRoll = null;
  let bestThrough = null;
  let bestPassenger = null;
  let bestIngress = null;
  let failureReasons = [];

  const maxFloorSpan = floorLength;
  const centerMaxLen = floorLength + 68;
  const passengerMaxLen = car.floor_length_seats_folded + 105;

  for (const rot of rotations) {
    const ingress = checkApertureIngress(rot, apWidth, apHeight);
    const usableLengthAtH = calculateUsableLength(floorLength, rot.h, tanRake, seatsFolded, roofHeight);

    // Track best aperture ingress pass-through
    if (ingress.canEnter) {
      if (!bestIngress || ingress.margin > bestIngress.margin) {
        bestIngress = {
          rot,
          angle: ingress.rollAngle,
          margin: ingress.margin,
          ingress
        };
      }
    }

    // 1. Flat Orthogonal Test
    const passesArch = rot.w <= archWidth;
    const passesRoof = rot.h <= roofHeight;
    const passesRake = rot.l <= usableLengthAtH;

    if (passesArch && passesRoof && passesRake && ingress.canEnter) {
      const margin = Math.min(usableLengthAtH - rot.l, archWidth - rot.w, roofHeight - rot.h);
      if (!bestFlat || margin > bestFlat.margin) {
        bestFlat = {
          rot,
          margin,
          ingress,
          usableLengthAtH
        };
      }
    } else {
      if (rot.l > maxFloorSpan) {
        if (!seatsFolded) {
          if (rot.l <= car.floor_length_seats_folded) {
            failureReasons.push(`Too long for boot floor with seats up (${rot.l} cm vs ${floorLength} cm limit). Tip: Fold the rear seats flat to fit easily (up to ${car.floor_length_seats_folded} cm room)!`);
          } else {
            failureReasons.push(`Too long for boot floor with seats up (${rot.l} cm vs ${floorLength} cm limit, max ${car.floor_length_seats_folded} cm with seats folded).`);
          }
        } else {
          if (rot.w > 30) {
            failureReasons.push(`Too long for boot floor (${rot.l} cm vs ${maxFloorSpan} cm max with seats folded) and too wide (${rot.w} cm) to slide between front seats (30 cm gap limit).`);
          } else {
            failureReasons.push(`Too long for boot floor (${rot.l} cm vs ${maxFloorSpan} cm max with seats folded).`);
          }
        }
      } else if (rot.l > usableLengthAtH && passesArch && passesRoof) {
        if (!seatsFolded && rot.l <= calculateUsableLength(car.floor_length_seats_folded, rot.h, tanRake, true, roofHeight)) {
          failureReasons.push(`Hits sloping rear window with seats up (max length at ${rot.h} cm height is ~${Math.round(usableLengthAtH)} cm). Tip: Fold the rear seats flat to slide further forward!`);
        } else {
          failureReasons.push(`Hits sloping rear window at ${rot.h} cm height (max length at this height is ~${Math.round(usableLengthAtH)} cm).`);
        }
      } else if (!passesArch) {
        failureReasons.push(`Exceeds wheel arch width (${rot.w} cm vs ${archWidth} cm limit).`);
      } else if (!passesRoof) {
        failureReasons.push(`Exceeds interior roof height (${rot.h} cm vs ${roofHeight} cm limit).`);
      }
    }

    // 5. Center Through-Load Test (Slide between front bucket seats over center console)
    // STRICTLY SINGLE ITEM (itemQty === 1) and width must clear the gap between front seats (<= 30 cm)
    if (itemQty === 1 && seatsFolded && ingress.canEnter && rot.w <= 30 && rot.h <= 26 && rot.l <= centerMaxLen) {
      const margin = Math.min(centerMaxLen - rot.l, 30 - rot.w, 26 - rot.h);
      if (!bestThrough || margin > bestThrough.margin) {
        bestThrough = {
          rot,
          margin,
          ingress,
          centerMaxLen
        };
      }
    }

    // 6. Reclined Front Passenger Seat Test (Full-length passenger side through-load)
    // STRICTLY SINGLE ITEM (itemQty === 1)
    const passAngle = 5.5;
    const passRad = (passAngle * Math.PI) / 180;
    const topPassH = (rot.l * Math.sin(passRad)) + (rot.h * Math.cos(passRad));
    if (itemQty === 1 && seatsFolded && ingress.canEnter && rot.w <= 46 && rot.h <= 42 && rot.l <= passengerMaxLen && topPassH <= (roofHeight + 10)) {
      const margin = Math.min(passengerMaxLen - rot.l, 46 - rot.w, 42 - rot.h);
      if (!bestPassenger || margin > bestPassenger.margin) {
        bestPassenger = {
          rot,
          angle: passAngle,
          margin,
          ingress,
          passengerMaxLen
        };
      }
    }

    // 2. Seatback Pitch Tilt Test (Front elevated on folded seatback)
    if (rot.w <= archWidth && ingress.canEnter) {
      for (let deg = 2; deg <= 35; deg += 0.5) {
        const rad = (deg * Math.PI) / 180;
        const cosA = Math.cos(rad);
        const sinA = Math.sin(rad);

        const topFrontH = (rot.l * sinA) + (rot.h * cosA);
        if (topFrontH > roofHeight) continue;

        const horizSpan = rot.l * cosA;
        const maxAllowedSpan = floorLength;
        if (horizSpan > maxAllowedSpan) continue;

        const rearTopH = rot.h * cosA;
        const rearTopShiftX = rot.h * sinA;
        const glassXAtRearTop = Math.max(0, rearTopH - beltH) * tanRake;
        const glassClearance = (floorLength - horizSpan) + rearTopShiftX - glassXAtRearTop;
        const roofClearance = roofHeight - topFrontH;

        if (glassClearance >= 0 && roofClearance >= 0) {
          const margin = Math.min(glassClearance, roofClearance, archWidth - rot.w);
          if (!bestPitch || margin > bestPitch.margin) {
            bestPitch = {
              rot,
              angle: Math.round(deg * 10) / 10,
              margin,
              topFrontH,
              horizSpan,
              ingress
            };
          }
        }
      }
    }

    // 3. Diagonal Floor Yaw Test (Corner-to-corner across boot floor)
    if (rot.h <= roofHeight && ingress.canEnter) {
      for (let deg = 2; deg <= 40; deg += 0.5) {
        const rad = (deg * Math.PI) / 180;
        const cosP = Math.cos(rad);
        const sinP = Math.sin(rad);

        const boundingL = (rot.l * cosP) + (rot.w * sinP);
        const boundingW = (rot.l * sinP) + (rot.w * cosP);
        const usableL = calculateUsableLength(floorLength, rot.h, tanRake, seatsFolded, roofHeight);

        // Allows lateral expansion into cabin width forward of wheel arches
        const allowedWidth = boundingL > 75 ? Math.min(cabinWidth - 6, archWidth + 18) : archWidth;

        if (boundingL <= usableL && boundingW <= allowedWidth) {
          const margin = Math.min(usableL - boundingL, allowedWidth - boundingW, roofHeight - rot.h);
          if (!bestYaw || margin > bestYaw.margin) {
            bestYaw = {
              rot,
              angle: Math.round(deg * 10) / 10,
              margin,
              boundingL,
              boundingW,
              ingress
            };
          }
        }
      }
    }

    // 4. Banked Sidewall Roll Test (Banked against wheel arch/sidewall)
    if (ingress.canEnter) {
      for (let deg = 4; deg <= 50; deg += 0.5) {
        const rad = (deg * Math.PI) / 180;
        const projW = (rot.w * Math.cos(rad)) + (rot.h * Math.sin(rad));
        const projH = (rot.w * Math.sin(rad)) + (rot.h * Math.cos(rad));
        const usableL = calculateUsableLength(floorLength, projH, tanRake, seatsFolded, roofHeight);

        if (projW <= archWidth && projH <= roofHeight && rot.l <= usableL) {
          const margin = Math.min(archWidth - projW, roofHeight - projH, usableL - rot.l);
          if (!bestRoll || margin > bestRoll.margin) {
            bestRoll = {
              rot,
              angle: Math.round(deg * 10) / 10,
              margin,
              projW,
              projH,
              ingress
            };
          }
        }
      }
    }
  }

  // Synthesize Overall Optimal Strategy
  let overallOptimal = null;

  if (bestFlat && bestFlat.margin >= 4) {
    overallOptimal = {
      mode: 'flat',
      rot: bestFlat.rot,
      angle: 0,
      status: 'comfortable',
      margin: bestFlat.margin,
      ingress: bestFlat.ingress,
      heading: 'Fits Straight & Flat (Comfortable)',
      instruction: `Fits easily with plenty of room to spare (about ${Math.round(bestFlat.margin)} cm extra length).`
    };
  } else if (bestFlat && !bestFlat.ingress.direct) {
    overallOptimal = {
      mode: 'ingress',
      rot: bestFlat.rot,
      angle: bestFlat.ingress.rollAngle,
      status: 'angled',
      margin: bestFlat.margin,
      ingress: bestFlat.ingress,
      heading: `Needs Angle To Load (~${bestFlat.ingress.rollAngle}° Roll)`,
      instruction: `A bit wide for the boot opening, but slides right in when tilted slightly (~${bestFlat.ingress.rollAngle}° roll), then sits flat on the floor.`
    };
  } else if (bestFlat) {
    overallOptimal = {
      mode: 'flat',
      rot: bestFlat.rot,
      angle: 0,
      status: 'tight',
      margin: bestFlat.margin,
      ingress: bestFlat.ingress,
      heading: 'Fits Flat (Snug Fit)',
      instruction: `It will fit, but it's a close fit with about ${Math.round(bestFlat.margin * 10) / 10} cm clearance. Take care closing the tailgate.`
    };
  } else if (bestPitch) {
    overallOptimal = {
      mode: 'pitch',
      rot: bestPitch.rot,
      angle: bestPitch.angle,
      status: 'angled',
      margin: bestPitch.margin,
      ingress: bestPitch.ingress,
      heading: `Seatback Tilt Fit (~${bestPitch.angle}° Tilt)`,
      instruction: `Hits the rear window glass if laid completely flat, but fits nicely propped against the seatback (~${bestPitch.angle}° tilt).`
    };
  } else if (bestYaw) {
    overallOptimal = {
      mode: 'yaw',
      rot: bestYaw.rot,
      angle: bestYaw.angle,
      status: 'angled',
      margin: bestYaw.margin,
      ingress: bestYaw.ingress,
      heading: `Diagonal Floor Fit (~${bestYaw.angle}° Angle)`,
      instruction: `Too long to fit straight, but fits easily when angled diagonally across the cargo bay.`
    };
  } else if (bestRoll) {
    overallOptimal = {
      mode: 'roll',
      rot: bestRoll.rot,
      angle: bestRoll.angle,
      status: 'angled',
      margin: bestRoll.margin,
      ingress: bestRoll.ingress,
      heading: `Banked Sidewall Fit (~${bestRoll.angle}° Roll)`,
      instruction: `Wider than the wheel arches when flat, but fits safely banked against the side wall at ~${bestRoll.angle}°.`
    };
  } else if (bestThrough) {
    overallOptimal = {
      mode: 'center',
      rot: bestThrough.rot,
      angle: 0,
      status: bestThrough.margin >= 4 ? 'comfortable' : 'tight',
      margin: bestThrough.margin,
      ingress: bestThrough.ingress,
      heading: 'Fits Between Front Seats',
      instruction: `Slides forward between the two front seats over the armrest console with ${Math.round(bestThrough.margin)} cm room.`
    };
  } else if (bestPassenger) {
    overallOptimal = {
      mode: 'passenger',
      rot: bestPassenger.rot,
      angle: bestPassenger.angle,
      status: bestPassenger.margin >= 4 ? 'comfortable' : 'tight',
      margin: bestPassenger.margin,
      ingress: bestPassenger.ingress,
      heading: `Fits On Reclined Seat (~${Math.round(bestPassenger.angle)}° Incline)`,
      instruction: `Nearly the full length of the car is usable (~${bestPassenger.passengerMaxLen} cm)! Reclining the passenger seat flat allows this item to rest comfortably on the seat ramp (~${Math.round(bestPassenger.angle)}° upward angle) extending into the front passenger footwell.`
    };
  } else {
    const canFitFolded = !seatsFolded && (
      (rawL <= car.floor_length_seats_folded && rawW <= archWidth && rawH <= roofHeight) ||
      (rawW <= car.floor_length_seats_folded && rawL <= archWidth && rawH <= roofHeight) ||
      (rawL <= passengerMaxLen && Math.min(rawW, rawH) <= 46 && Math.max(rawW, rawH) <= 42) ||
      (rawW <= passengerMaxLen && Math.min(rawL, rawH) <= 46 && Math.max(rawL, rawH) <= 42)
    );
    overallOptimal = {
      mode: 'colliding',
      rot: { l: rawL, w: rawW, h: rawH },
      angle: 0,
      status: 'colliding',
      margin: -1,
      ingress: checkApertureIngress({ l: rawL, w: rawW, h: rawH }, apWidth, apHeight),
      heading: canFitFolded ? "Won't Fit (Seats Up) – Fold Seats & Recline Passenger Seat" : "Too Large For This Boot",
      instruction: canFitFolded 
        ? "This item won't fit with the rear seats up, but should fit once you fold the rear seats flat and recline the front passenger seat!"
        : "This item is too large for the interior space of this car."
    };
  }

  return {
    optimal: overallOptimal,
    modes: {
      flat: bestFlat,
      pitch: bestPitch,
      yaw: bestYaw,
      roll: bestRoll,
      center: bestThrough,
      passenger: bestPassenger,
      ingress: bestIngress
    },
    carLimits: {
      floorLength,
      archWidth,
      roofHeight,
      apWidth,
      apHeight,
      tanRake
    }
  };
}

function evaluateFitment() {
  if (!selectedCar) return;

  if (activeLoadMode === 'bundle') {
    const bundle = tripBundles.find(b => b.id === activeBundleId) || tripBundles[0];
    updateBundleManifest(bundle);

    let bundleOutcome = evaluateBundleFitment(selectedCar, bundle, foldSeatsCheckbox.checked);

    if (bundleOutcome.requireFolded && !userExplicitSeatToggle) {
      foldSeatsCheckbox.checked = true;
      bundleOutcome = evaluateBundleFitment(selectedCar, bundle, true);
    }

    const seatsFolded = foldSeatsCheckbox.checked;
    const floorLength = seatsFolded ? selectedCar.floor_length_seats_folded : selectedCar.floor_length_seats_up;
    const archWidth = selectedCar.wheel_arch_width;
    const roofHeight = selectedCar.roof_height;
    const apWidth = selectedCar.aperture_width;
    const apHeight = selectedCar.aperture_height;

    const floorIn = (floorLength / 2.54).toFixed(1);
    const archIn = (archWidth / 2.54).toFixed(1);
    const roofIn = (roofHeight / 2.54).toFixed(1);
    const apWIn = (apWidth / 2.54).toFixed(1);
    const apHIn = (apHeight / 2.54).toFixed(1);

    if (specFloor) {
      const configLabel = seatsFolded ? 'seats folded' : 'seats up';
      specFloor.textContent = currentUnit === 'in'
        ? `${floorIn} in / ${floorLength} cm (${configLabel})`
        : `${floorLength} cm (${floorIn} in, ${configLabel})`;
    }
    if (specArches) {
      specArches.textContent = currentUnit === 'in'
        ? `${archIn} in (${archWidth} cm)`
        : `${archWidth} cm (${archIn} in)`;
    }
    if (specRoof) {
      specRoof.textContent = currentUnit === 'in'
        ? `${roofIn} in (${roofHeight} cm)`
        : `${roofHeight} cm (${roofIn} in)`;
    }
    if (specAperture) {
      specAperture.textContent = currentUnit === 'in'
        ? `${apWIn} × ${apHIn} in`
        : `${apWidth} × ${apHeight} cm`;
    }
    if (specsCarName) specsCarName.textContent = selectedCar.name;
    if (hudBodyType) hudBodyType.textContent = selectedCar.body_type.toUpperCase();

    if (bundleOutcome.status === 'comfortable') {
      resultBanner.className = 'result-banner fits-comfortable';
      resultBanner.textContent = seatsFolded
        ? `🎉 All ${bundle.name} Items Fit (Seats Folded)!`
        : `🎉 All ${bundle.name} Items Fit (Seats In Place)!`;
    } else if (bundleOutcome.status === 'tight') {
      resultBanner.className = 'result-banner fits-tight';
      resultBanner.textContent = `⚠️ Tight Fit: ${bundle.name} Fits With Snug Clearance!`;
    } else {
      resultBanner.className = 'result-banner will-not-fit';
      resultBanner.textContent = seatsFolded
        ? `❌ ${bundle.name} Exceeds Even Folded Boot Space`
        : `❌ Won't Fit (Seats Up) – Fold Rear Seats To Fit!`;
    }

    resultExplanation.textContent = bundleOutcome.instruction;

    if (chipIngress) {
      chipIngress.className = 'strategy-chip clears';
      chipIngress.textContent = '✓ Tailgate Opening: All items pass';
    }
    if (chipStowed) {
      if (bundleOutcome.fits) {
        chipStowed.className = 'strategy-chip clears';
        chipStowed.textContent = seatsFolded
          ? `💺 Rear Seats: Folded flat (${bundle.items.length} items stowed)`
          : `💺 Rear Seats: In place (${bundle.items.length} items stowed)`;
      } else {
        chipStowed.className = 'strategy-chip colliding';
        chipStowed.textContent = '✕ Boot Space: Items exceed cargo floor';
      }
    }

    const bootLitres = getCarBootLitres(selectedCar, seatsFolded);
    const totalCargoLitres = bundleOutcome.totalLitres;
    const pct = bootLitres > 0 ? Math.round((totalCargoLitres / bootLitres) * 100) : 0;
    const clampedPct = Math.min(100, Math.max(0, pct));

    if (cargoVolumeVal) {
      cargoVolumeVal.textContent = `${totalCargoLitres} L (${bundle.items.length} items)`;
    }
    if (bootVolumeVal) {
      bootVolumeVal.textContent = `${bootLitres} L (${seatsFolded ? 'seats folded' : 'seats up'})`;
    }
    if (volumePercentBadge) {
      volumePercentBadge.textContent = `${pct}% full`;
      volumePercentBadge.className = 'volume-percent-badge ' + (pct > 100 ? 'overflow' : pct > 75 ? 'warn' : 'ok');
    }
    if (volumeMeterBar) {
      volumeMeterBar.style.width = `${clampedPct}%`;
      if (pct > 100) {
        volumeMeterBar.style.background = 'linear-gradient(90deg, #f59e0b, #ef4444)';
      } else if (pct > 75) {
        volumeMeterBar.style.background = 'linear-gradient(90deg, #10b981, #f59e0b)';
      } else {
        volumeMeterBar.style.background = 'linear-gradient(90deg, #3b82f6, #10b981)';
      }
    }
    if (volumeFooterTip) {
      const diff = bootLitres - totalCargoLitres;
      volumeFooterTip.textContent = diff > 0 ? `~${diff} L remaining for jackets & essentials` : `Full capacity utilization`;
    }

    if (safetyAdvisoryCard) {
      if (bundle.id === 'family-holiday') {
        if (advisoryIcon) advisoryIcon.textContent = '👶';
        if (advisoryTitle) advisoryTitle.textContent = 'Stroller Placement Safety';
        if (advisoryText) advisoryText.textContent = 'Lock stroller wheel brakes and keep the chassis low so wheels do not roll against the rear windscreen while driving.';
        safetyAdvisoryCard.style.display = 'flex';
      } else if (bundle.id === 'ikea-haul') {
        if (advisoryIcon) advisoryIcon.textContent = '⚠️';
        if (advisoryTitle) advisoryTitle.textContent = 'Long Cargo Hazard';
        if (advisoryText) advisoryText.textContent = 'Tether long furniture flatpacks firmly using boot tie-down rings to prevent shifting under braking.';
        safetyAdvisoryCard.style.display = 'flex';
      } else {
        safetyAdvisoryCard.style.display = 'none';
      }
    }

    const bundleBoundingBoxes = {
      'family-holiday': { l: 85, w: 96, h: 66 },
      'airport-run': { l: 55, w: 82, h: 42 },
      'golf-weekend': { l: 122, w: 66, h: 32 },
      'camping-weekend': { l: 75, w: 72, h: 56 },
      'ikea-haul': { l: 205, w: 68, h: 25 }
    };
    const bBounds = bundleBoundingBoxes[bundle.id] || { l: 85, w: 96, h: 66 };

    lastFitResult = {
      bundle,
      status: bundleOutcome.status,
      rot: bBounds,
      mode: 'flat',
      angle: 0,
      instruction: bundleOutcome.instruction,
      ingress: { canEnter: true, direct: true }
    };

    update3DStudio(selectedCar, seatsFolded, lastFitResult);
    return;
  }

  const inputL = parseFloat(cargoLengthInput.value) || 0;
  const inputW = parseFloat(cargoWidthInput.value) || 0;
  const inputH = parseFloat(cargoHeightInput.value) || 0;

  // Convert to centimeters internally for math solvers and 3D studio
  const rawL = currentUnit === 'in' ? inputL * 2.54 : inputL;
  const rawW = currentUnit === 'in' ? inputW * 2.54 : inputW;
  const rawH = currentUnit === 'in' ? inputH * 2.54 : inputH;

  // Intelligent Automatic Seat Folding:
  // Default state is rear seats UP/in place. Only fold if the item requires it!
  let seatsFolded = foldSeatsCheckbox.checked;

  if (!userExplicitSeatToggle && rawL > 0 && rawW > 0 && rawH > 0) {
    if (activeAngleMode === 'passenger' || activeAngleMode === 'center') {
      // Through-loading modes require folding the rear seats
      seatsFolded = true;
      foldSeatsCheckbox.checked = true;
    } else {
      // Check if the item fits flat in the boot with rear seats up / in place
      const outcomeSeatsUp = solveAllFitmentAngles(selectedCar, rawL, rawW, rawH, false);
      const fitsFlatSeatsUp = (outcomeSeatsUp.optimal.mode === 'flat' && outcomeSeatsUp.optimal.status !== 'colliding');

      if (fitsFlatSeatsUp) {
        // Fits comfortably or flat in the boot with seats in place!
        seatsFolded = false;
        foldSeatsCheckbox.checked = false;
      } else {
        // Larger item that exceeds standard seats-up boot space: fold the rear seats flat!
        seatsFolded = true;
        foldSeatsCheckbox.checked = true;
      }
    }
  } else if (activeAngleMode === 'passenger' || activeAngleMode === 'center') {
    seatsFolded = true;
    foldSeatsCheckbox.checked = true;
  }

  const floorLength = seatsFolded ? selectedCar.floor_length_seats_folded : selectedCar.floor_length_seats_up;
  const archWidth = selectedCar.wheel_arch_width;
  const roofHeight = selectedCar.roof_height;
  const apWidth = selectedCar.aperture_width;
  const apHeight = selectedCar.aperture_height;
  const rakeRad = (selectedCar.rake_angle_deg * Math.PI) / 180;
  const tanRake = Math.tan(rakeRad);

  const floorIn = (floorLength / 2.54).toFixed(1);
  const archIn = (archWidth / 2.54).toFixed(1);
  const roofIn = (roofHeight / 2.54).toFixed(1);
  const apWIn = (apWidth / 2.54).toFixed(1);
  const apHIn = (apHeight / 2.54).toFixed(1);

  if (specFloor) {
    const configLabel = seatsFolded ? 'seats folded' : 'seats up';
    specFloor.textContent = currentUnit === 'in'
      ? `${floorIn} in / ${floorLength} cm (${configLabel})`
      : `${floorLength} cm (${floorIn} in, ${configLabel})`;
  }
  if (specArches) {
    specArches.textContent = currentUnit === 'in'
      ? `${archIn} in (${archWidth} cm)`
      : `${archWidth} cm (${archIn} in)`;
  }
  if (specRoof) {
    specRoof.textContent = currentUnit === 'in'
      ? `${roofIn} in (${roofHeight} cm)`
      : `${roofHeight} cm (${roofIn} in)`;
  }
  if (specAperture) {
    specAperture.textContent = currentUnit === 'in'
      ? `${apWIn} × ${apHIn} in`
      : `${apWidth} × ${apHeight} cm`;
  }
  if (specsCarName) specsCarName.textContent = selectedCar.name;
  if (hudBodyType) hudBodyType.textContent = selectedCar.body_type.toUpperCase();

  if (rawL <= 0 || rawW <= 0 || rawH <= 0) {
    resultBanner.className = 'result-banner will-not-fit';
    resultBanner.textContent = 'Invalid Dimensions';
    resultExplanation.textContent = 'Please enter positive dimensions for length, width, and height.';
    if (strategyHeading) strategyHeading.textContent = 'Enter dimensions above';
    return;
  }

  currentSolverOutcome = solveAllFitmentAngles(selectedCar, rawL, rawW, rawH, seatsFolded, itemQuantity);
  const optimal = currentSolverOutcome.optimal;

  let activeResult = null;

  if (activeAngleMode === 'auto') {
    activeResult = optimal;
    const optAngle = Math.round(activeResult.angle || 0);
    if (customAngleSlider) customAngleSlider.value = optAngle;
    if (angleValueBadge) angleValueBadge.textContent = activeResult.mode === 'passenger' ? 'Flat' : `${optAngle}°`;
    if (angleSliderLabel) {
      if (activeResult.mode === 'pitch') angleSliderLabel.textContent = 'Seatback Tilt:';
      else if (activeResult.mode === 'yaw') angleSliderLabel.textContent = 'Diagonal Yaw:';
      else if (activeResult.mode === 'roll') angleSliderLabel.textContent = 'Bank Roll:';
      else if (activeResult.mode === 'ingress') angleSliderLabel.textContent = 'Ingress Roll:';
      else if (activeResult.mode === 'center') angleSliderLabel.textContent = 'Through-Load:';
      else if (activeResult.mode === 'passenger') angleSliderLabel.textContent = 'Passenger Recline:';
      else angleSliderLabel.textContent = 'Loading Angle:';
    }
    if (angleStatusHint) angleStatusHint.textContent = `Auto optimal: ${activeResult.heading}`;
  } else {
    // Mode explicitly selected by user
    const targetModeData = currentSolverOutcome.modes[activeAngleMode];
    const candidateRot = (targetModeData && targetModeData.rot) || optimal.rot;

    let testAngle = 0;
    if (manualAngleSliderValue !== null) {
      testAngle = manualAngleSliderValue;
    } else if (targetModeData && targetModeData.angle !== undefined) {
      testAngle = targetModeData.angle;
    } else {
      // Sensible default starting angles for manual mode testing
      if (activeAngleMode === 'pitch') testAngle = 14;
      else if (activeAngleMode === 'yaw') testAngle = 18;
      else if (activeAngleMode === 'roll') testAngle = 20;
      else if (activeAngleMode === 'passenger') testAngle = 5.5;
      else if (activeAngleMode === 'ingress') testAngle = (targetModeData && targetModeData.ingress && !targetModeData.ingress.direct) ? targetModeData.ingress.rollAngle : 0;
      else testAngle = 0;
    }

    if (customAngleSlider) customAngleSlider.value = Math.round(testAngle);
    if (angleValueBadge) angleValueBadge.textContent = activeAngleMode === 'passenger' ? (testAngle === 0 ? '0° Flat' : `~${Math.round(testAngle)}° Incline`) : `${Math.round(testAngle)}°`;

    if (activeAngleMode === 'flat') {
      if (angleSliderLabel) angleSliderLabel.textContent = 'Loading Angle:';
      if (angleStatusHint) angleStatusHint.textContent = 'Flat 0° on cargo floor';
      if (customAngleSlider) customAngleSlider.value = 0;
      if (angleValueBadge) angleValueBadge.textContent = '0°';

      const passesArch = candidateRot.w <= archWidth;
      const passesRoof = candidateRot.h <= roofHeight;
      const usableL = calculateUsableLength(floorLength, candidateRot.h, tanRake, seatsFolded, roofHeight);
      const passesRake = candidateRot.l <= usableL;
      const ingress = checkApertureIngress(candidateRot, apWidth, apHeight);

      if (passesArch && passesRoof && passesRake && ingress.canEnter) {
        const m = Math.min(usableL - candidateRot.l, archWidth - candidateRot.w, roofHeight - candidateRot.h);
        activeResult = {
          mode: 'flat',
          rot: candidateRot,
          angle: 0,
          status: m >= 4 ? 'comfortable' : 'tight',
          margin: m,
          ingress,
          heading: m >= 4 ? 'Fits Flat (Comfortable)' : 'Fits Flat (Tight)',
          instruction: `Laid flat on boot floor with ${Math.round(m * 10) / 10} cm clearance buffer.`
        };
      } else {
        let failReasons = [];
        if (!passesArch) failReasons.push(`Width (${candidateRot.w} cm) exceeds wheel arches (${archWidth} cm)`);
        if (!passesRoof) failReasons.push(`Height (${candidateRot.h} cm) exceeds roof ceiling (${roofHeight} cm)`);
        if (!passesRake) failReasons.push(`Length (${candidateRot.l} cm) exceeds usable cargo depth (~${Math.round(usableL)} cm)`);
        if (!ingress.canEnter) failReasons.push('Exceeds tailgate aperture frame opening');

        activeResult = {
          mode: 'flat',
          rot: candidateRot,
          angle: 0,
          status: 'colliding',
          margin: -1,
          ingress,
          heading: 'Collides When Laid Flat',
          instruction: failReasons.join('; ') + '.'
        };
      }

    } else if (activeAngleMode === 'pitch') {
      if (angleSliderLabel) angleSliderLabel.textContent = 'Seatback Tilt:';
      if (angleStatusHint) angleStatusHint.textContent = 'Elevate front edge onto seatback';

      const rad = (testAngle * Math.PI) / 180;
      const topFrontH = (candidateRot.l * Math.sin(rad)) + (candidateRot.h * Math.cos(rad));
      const horizSpan = candidateRot.l * Math.cos(rad);
      const maxAllowedSpan = floorLength;
      const rearTopH = candidateRot.h * Math.cos(rad);
      const rearTopShiftX = candidateRot.h * Math.sin(rad);
      const beltH = Math.min(24, roofHeight * 0.35);
      const glassXAtRearTop = Math.max(0, rearTopH - beltH) * tanRake;
      const glassClearance = (floorLength - horizSpan) + rearTopShiftX - glassXAtRearTop;
      const roofClearance = roofHeight - topFrontH;
      const ingress = checkApertureIngress(candidateRot, apWidth, apHeight);

      const passesArch = candidateRot.w <= archWidth;
      const passesRoof = roofClearance >= 0;
      const passesSpan = horizSpan <= maxAllowedSpan;
      const passesGlass = glassClearance >= 0;
      const passesIngress = ingress.canEnter;
      const clears = passesArch && passesRoof && passesSpan && passesGlass && passesIngress;

      let instruction = '';
      if (clears) {
        instruction = `Tilted ~${Math.round(testAngle)}° with front propped on seatback. Clears glass by ${Math.round(glassClearance * 10) / 10} cm, ceiling by ${Math.round(roofClearance * 10) / 10} cm.`;
      } else {
        let failReasons = [];
        if (!passesRoof) failReasons.push(`Hits ceiling (elevated front reaches ${Math.round(topFrontH)} cm vs ${roofHeight} cm roof limit)`);
        if (!passesGlass) failReasons.push('Rear edge contacts sloping rear window');
        if (!passesArch) failReasons.push(`Width (${candidateRot.w} cm) exceeds wheel arches (${archWidth} cm)`);
        if (!passesSpan) failReasons.push('Horizontal span exceeds cargo floor depth');
        if (!passesIngress) failReasons.push('Exceeds tailgate aperture frame');
        instruction = `At ${Math.round(testAngle)}° tilt: ${failReasons.join('; ')}.`;
      }

      activeResult = {
        mode: 'pitch',
        rot: candidateRot,
        angle: testAngle,
        status: clears ? 'angled' : 'colliding',
        margin: clears ? Math.min(glassClearance, roofClearance) : -1,
        ingress,
        heading: clears ? `Seatback Tilt (~${Math.round(testAngle)}° Tilt)` : `Tilt Colliding at ${Math.round(testAngle)}°`,
        instruction
      };

    } else if (activeAngleMode === 'yaw') {
      if (angleSliderLabel) angleSliderLabel.textContent = 'Diagonal Yaw:';
      if (angleStatusHint) angleStatusHint.textContent = 'Angle corner-to-corner across floor';

      const rad = (testAngle * Math.PI) / 180;
      const boundingL = (candidateRot.l * Math.cos(rad)) + (candidateRot.w * Math.sin(rad));
      const boundingW = (candidateRot.l * Math.sin(rad)) + (candidateRot.w * Math.cos(rad));
      const usableL = calculateUsableLength(floorLength, candidateRot.h, tanRake, seatsFolded, roofHeight);
      const cabinWidth = selectedCar.overall_width * 0.82;
      const allowedW = boundingL > 75 ? Math.min(cabinWidth - 6, archWidth + 18) : archWidth;
      const ingress = checkApertureIngress(candidateRot, apWidth, apHeight);

      const passesL = boundingL <= usableL;
      const passesW = boundingW <= allowedW;
      const passesRoof = candidateRot.h <= roofHeight;
      const passesIngress = ingress.canEnter;
      const clears = passesL && passesW && passesRoof && passesIngress;

      let instruction = '';
      if (clears) {
        instruction = `Angled ${Math.round(testAngle)}° diagonally across cargo floor with ${Math.round((usableL - boundingL) * 10) / 10} cm length margin and ${Math.round(allowedW - boundingW)} cm lateral clearance.`;
      } else {
        let failReasons = [];
        if (!passesL) failReasons.push(`Diagonal length span (${Math.round(boundingL)} cm) exceeds usable cargo depth (~${Math.round(usableL)} cm)`);
        if (!passesW) failReasons.push(`Diagonal width span (${Math.round(boundingW)} cm) exceeds bay width (${Math.round(allowedW)} cm)`);
        if (!passesRoof) failReasons.push(`Height (${candidateRot.h} cm) exceeds roof ceiling (${roofHeight} cm)`);
        if (!passesIngress) failReasons.push('Cannot enter tailgate aperture opening');
        instruction = `At ${Math.round(testAngle)}° diagonal angle: ${failReasons.join('; ')}.`;
      }

      activeResult = {
        mode: 'yaw',
        rot: candidateRot,
        angle: testAngle,
        status: clears ? 'angled' : 'colliding',
        margin: clears ? Math.min(usableL - boundingL, allowedW - boundingW, roofHeight - candidateRot.h) : -1,
        ingress,
        heading: clears ? `Diagonal Floor (~${Math.round(testAngle)}° Angle)` : `Diagonal Colliding at ${Math.round(testAngle)}°`,
        instruction
      };

    } else if (activeAngleMode === 'roll') {
      if (angleSliderLabel) angleSliderLabel.textContent = 'Bank Roll:';
      if (angleStatusHint) angleStatusHint.textContent = 'Lean against sidewall / wheel arch';

      const rad = (testAngle * Math.PI) / 180;
      const projW = (candidateRot.w * Math.cos(rad)) + (candidateRot.h * Math.sin(rad));
      const projH = (candidateRot.w * Math.sin(rad)) + (candidateRot.h * Math.cos(rad));
      const usableL = calculateUsableLength(floorLength, projH, tanRake, seatsFolded, roofHeight);
      const ingress = checkApertureIngress(candidateRot, apWidth, apHeight);

      const passesArch = projW <= archWidth;
      const passesRoof = projH <= roofHeight;
      const passesLength = candidateRot.l <= usableL;
      const passesIngress = ingress.canEnter;
      const clears = passesArch && passesRoof && passesLength && passesIngress;

      let instruction = '';
      if (clears) {
        instruction = `Banked at ~${Math.round(testAngle)}° against sidewall. Projected width is ${Math.round(projW)} cm (limit ${archWidth} cm), height is ${Math.round(projH)} cm (limit ${roofHeight} cm), with ${Math.round((usableL - candidateRot.l) * 10) / 10} cm length margin.`;
      } else {
        let failReasons = [];
        if (!passesArch) failReasons.push(`Banked width (${Math.round(projW)} cm) exceeds wheel arches (${archWidth} cm)`);
        if (!passesRoof) failReasons.push(`Banked height (${Math.round(projH)} cm) exceeds roof ceiling (${roofHeight} cm)`);
        if (!passesLength) failReasons.push(`Length (${candidateRot.l} cm) contacts sloping window glass at this height (limit ~${Math.round(usableL)} cm)`);
        if (!passesIngress) failReasons.push('Exceeds tailgate aperture frame opening');
        instruction = `At ${Math.round(testAngle)}° roll: ${failReasons.join('; ')}.`;
      }

      activeResult = {
        mode: 'roll',
        rot: candidateRot,
        angle: testAngle,
        status: clears ? 'angled' : 'colliding',
        margin: clears ? Math.min(archWidth - projW, roofHeight - projH, usableL - candidateRot.l) : -1,
        ingress,
        heading: clears ? `Banked Sidewall (~${Math.round(testAngle)}° Roll)` : `Banked Colliding at ${Math.round(testAngle)}°`,
        instruction
      };

    } else if (activeAngleMode === 'ingress') {
      if (angleSliderLabel) angleSliderLabel.textContent = 'Ingress Roll:';
      if (angleStatusHint) angleStatusHint.textContent = 'Clearance passing tailgate frame';

      const rad = (testAngle * Math.PI) / 180;
      const projW = (candidateRot.w * Math.cos(rad)) + (candidateRot.h * Math.sin(rad));
      const projH = (candidateRot.w * Math.sin(rad)) + (candidateRot.h * Math.cos(rad));
      const passesAperture = (projW <= apWidth && projH <= apHeight);
      const margin = passesAperture ? Math.min(apWidth - projW, apHeight - projH) : -Math.max(projW - apWidth, projH - apHeight);
      const ingress = {
        direct: testAngle === 0 && passesAperture,
        canEnter: passesAperture,
        rollAngle: testAngle,
        margin: Math.round(margin * 10) / 10
      };

      let instruction = '';
      if (passesAperture) {
        instruction = testAngle > 0
          ? `Slips through the ${apWidth} × ${apHeight} cm tailgate opening tilted at ~${Math.round(testAngle)}° roll with ${Math.round(margin)} cm clearance.`
          : `Passes directly through the ${apWidth} × ${apHeight} cm tailgate aperture without tilting with ${Math.round(margin)} cm clearance buffer.`;
      } else {
        let failReasons = [];
        if (projW > apWidth) failReasons.push(`Width (${Math.round(projW)} cm vs ${apWidth} cm opening width)`);
        if (projH > apHeight) failReasons.push(`Height (${Math.round(projH)} cm vs ${apHeight} cm opening height)`);
        instruction = `At ${Math.round(testAngle)}° ingress angle, item exceeds tailgate frame: ${failReasons.join(', ')}.`;
      }

      activeResult = {
        mode: 'ingress',
        rot: candidateRot,
        angle: testAngle,
        status: passesAperture ? (testAngle > 0 ? 'angled' : 'comfortable') : 'colliding',
        margin: Math.round(margin * 10) / 10,
        ingress,
        heading: passesAperture
          ? (testAngle > 0 ? `Hatch Entry Clears (~${Math.round(testAngle)}° Roll)` : `Direct Hatch Entry Clears (0°)`)
          : `Aperture Blocked at ${Math.round(testAngle)}°`,
        instruction
      };
    } else if (activeAngleMode === 'center') {
      if (angleSliderLabel) angleSliderLabel.textContent = 'Through-Load:';
      if (angleStatusHint) angleStatusHint.textContent = 'Slide between front seats to dash';
      if (customAngleSlider) customAngleSlider.value = 0;
      if (angleValueBadge) angleValueBadge.textContent = '0°';

      const centerMaxLen = floorLength + 68;
      const ingress = checkApertureIngress(candidateRot, apWidth, apHeight);
      const fitsThrough = (itemQuantity === 1) && seatsFolded && ingress.canEnter && candidateRot.w <= 30 && candidateRot.h <= 26 && candidateRot.l <= centerMaxLen;

      if (fitsThrough) {
        const m = Math.min(centerMaxLen - candidateRot.l, 30 - candidateRot.w, 26 - candidateRot.h);
        activeResult = {
          mode: 'center',
          rot: candidateRot,
          angle: 0,
          status: m >= 4 ? 'comfortable' : 'tight',
          margin: m,
          ingress,
          heading: m >= 4 ? 'Fits Between Front Seats (Comfortable)' : 'Fits Between Front Seats (Tight)',
          instruction: `Slides through the 30 cm gap between the front bucket seats over the center console, clearing to the dashboard with ${Math.round(m * 10) / 10} cm margin.`
        };
      } else {
        let failReasons = [];
        if (itemQuantity > 1) failReasons.push(`Through-load between seats only accommodates 1 item (${itemQuantity}× items cannot fit between front seats)`);
        if (!seatsFolded) failReasons.push('Requires rear seats to be folded flat');
        if (candidateRot.w > 30) failReasons.push(`Width (${candidateRot.w} cm) exceeds 30 cm gap between front seats`);
        if (candidateRot.h > 26) failReasons.push(`Height (${candidateRot.h} cm) exceeds 26 cm console clearance`);
        if (candidateRot.l > centerMaxLen) failReasons.push(`Length (${candidateRot.l} cm) exceeds dashboard clearance (~${centerMaxLen} cm)`);
        if (!ingress.canEnter) failReasons.push('Exceeds tailgate aperture opening');

        activeResult = {
          mode: 'center',
          rot: candidateRot,
          angle: 0,
          status: 'colliding',
          margin: -1,
          ingress,
          heading: 'Cannot Fit Through Center',
          instruction: failReasons.join('; ') + '.'
        };
      }
    } else if (activeAngleMode === 'passenger') {
      if (angleSliderLabel) angleSliderLabel.textContent = 'Passenger Incline:';
      if (angleStatusHint) angleStatusHint.textContent = `Angled ~${Math.round(testAngle)}° resting on reclined front seat`;
      if (customAngleSlider) customAngleSlider.value = Math.round(testAngle);
      if (angleValueBadge) angleValueBadge.textContent = testAngle === 0 ? '0° Flat' : `~${Math.round(testAngle)}° Incline`;

      const passengerMaxLen = car.floor_length_seats_folded + 105;
      const ingress = checkApertureIngress(candidateRot, apWidth, apHeight);
      const rad = (testAngle * Math.PI) / 180;
      const topFrontH = (candidateRot.l * Math.sin(rad)) + (candidateRot.h * Math.cos(rad));
      const fitsPassenger = (itemQuantity === 1) && seatsFolded && ingress.canEnter && candidateRot.w <= 46 && candidateRot.h <= 42 && candidateRot.l <= passengerMaxLen && topFrontH <= (roofHeight + 10);

      if (fitsPassenger) {
        const m = Math.min(passengerMaxLen - candidateRot.l, 46 - candidateRot.w, 42 - candidateRot.h);
        activeResult = {
          mode: 'passenger',
          rot: candidateRot,
          angle: testAngle,
          status: m >= 4 ? 'comfortable' : 'tight',
          margin: m,
          ingress,
          passengerMaxLen,
          heading: m >= 4 ? `Fits On Reclined Seat (~${Math.round(testAngle)}° Incline)` : `Fits On Reclined Seat (Tight Squeeze)`,
          instruction: `Nearly the full length of the car is usable (~${passengerMaxLen} cm)! Reclining the passenger seat flat allows this item to rest securely on the seat ramp (~${Math.round(testAngle)}° upward angle) with ${Math.round(m * 10) / 10} cm room to the front footwell.`
        };
      } else {
        let failReasons = [];
        if (itemQuantity > 1) failReasons.push(`Reclined passenger seat only accommodates 1 item (${itemQuantity}× items cannot fit on a single passenger seat)`);
        if (!seatsFolded) failReasons.push('Requires rear seats to be folded flat');
        if (candidateRot.w > 46) failReasons.push(`Width (${candidateRot.w} cm) exceeds 46 cm passenger lane width`);
        if (candidateRot.h > 42) failReasons.push(`Height (${candidateRot.h} cm) exceeds 42 cm roof/dashboard clearance`);
        if (candidateRot.l > passengerMaxLen) failReasons.push(`Length (${candidateRot.l} cm) exceeds maximum vehicle length (~${passengerMaxLen} cm)`);
        if (topFrontH > roofHeight + 10) failReasons.push(`At ${Math.round(testAngle)}° incline, front contacts cabin roof (height ${Math.round(topFrontH)} cm)`);
        if (!ingress.canEnter) failReasons.push('Exceeds tailgate aperture opening');

        activeResult = {
          mode: 'passenger',
          rot: candidateRot,
          angle: testAngle,
          status: 'colliding',
          margin: -1,
          ingress,
          passengerMaxLen,
          heading: 'Cannot Fit In Passenger Lane',
          instruction: failReasons.join('; ') + '.'
        };
      }
    }
  }

    const currentActivePreset = document.querySelector('.preset-btn.active');
  activeResult.presetName = currentActivePreset ? (currentActivePreset.dataset.name || currentActivePreset.textContent || '') : '';
  lastFitResult = activeResult;

  // Update UI Elements with friendly, human-first copy
  if (activeResult.status === 'comfortable') {
    resultBanner.className = 'result-banner fits-comfortable';
    if (activeResult.mode === 'passenger') {
      resultBanner.textContent = `🎉 Yes, It Fits (Resting On Reclined Seat, ~${Math.round(activeResult.angle || 5.5)}° Incline)!`;
    } else if (activeResult.mode === 'center') {
      resultBanner.textContent = '🎉 Yes, It Fits (Through Front Seats)!';
    } else if (seatsFolded) {
      resultBanner.textContent = '🎉 Yes, It Fits (Seats Folded Flat)!';
    } else {
      resultBanner.textContent = '🎉 Yes, It Fits (Seats In Place)!';
    }
  } else if (activeResult.status === 'tight') {
    resultBanner.className = 'result-banner fits-tight';
    if (activeResult.mode === 'passenger') {
      resultBanner.textContent = `⚠️ Fits (Resting On Reclined Seat, ~${Math.round(activeResult.angle || 5.5)}° Incline) – Snug Fit!`;
    } else if (seatsFolded) {
      resultBanner.textContent = '⚠️ Tight Squeeze (Seats Folded) – But It Fits!';
    } else {
      resultBanner.textContent = '⚠️ Tight Squeeze (Seats In Place) – But It Fits!';
    }
  } else if (activeResult.status === 'angled') {
    resultBanner.className = 'result-banner fits-angled';
    resultBanner.textContent = seatsFolded
      ? `📐 Fits With A Tilt (~${Math.round(activeResult.angle)}°, Seats Folded)`
      : `📐 Fits With A Tilt (~${Math.round(activeResult.angle)}°, Seats In Place)`;
  } else {
    const canFitFolded = !seatsFolded && (
      rawL <= selectedCar.floor_length_seats_folded
    );
    resultBanner.className = 'result-banner will-not-fit';
    resultBanner.textContent = canFitFolded 
      ? "❌ Won't Fit (Seats Up) – Fold Seats Flat To Fit!" 
      : "❌ Too Large For This Boot";
  }

  resultExplanation.textContent = activeResult.instruction;

  if (strategyBadge) {
    strategyBadge.textContent = activeAngleMode === 'auto' ? 'BEST FIT' : activeAngleMode.toUpperCase();
  }
  if (strategyHeading) {
    strategyHeading.textContent = activeResult.heading;
  }

  // Update Status Chips (friendly plain-English)
  if (chipIngress && activeResult.ingress) {
    if (activeResult.ingress.canEnter) {
      chipIngress.className = 'strategy-chip clears';
      chipIngress.textContent = activeResult.ingress.direct
        ? '✓ Boot Opening: Clears easily'
        : `✓ Boot Opening: Clears tilted (~${Math.round(activeResult.ingress.rollAngle)}°)`;
    } else {
      chipIngress.className = 'strategy-chip colliding';
      chipIngress.textContent = '✕ Boot Opening: Too big to enter';
    }
  }

  if (chipStowed) {
    if (activeResult.status === 'comfortable' || activeResult.status === 'tight') {
      chipStowed.className = 'strategy-chip clears';
      if (activeResult.mode === 'passenger') {
        chipStowed.textContent = `🛋️ Passenger Seat: Reclined (~${Math.round(activeResult.angle || 5.5)}° Incline, +${Math.max(0, Math.round(activeResult.margin))} cm room)`;
      } else if (activeResult.mode === 'center') {
        chipStowed.textContent = `↔ Center: Through Seats (+${Math.max(0, Math.round(activeResult.margin))} cm room)`;
      } else if (seatsFolded) {
        chipStowed.textContent = `💺 Rear Seats: Folded flat (+${Math.max(0, Math.round(activeResult.margin))} cm room)`;
      } else {
        chipStowed.textContent = `💺 Rear Seats: In place (+${Math.max(0, Math.round(activeResult.margin))} cm room)`;
      }
    } else if (activeResult.status === 'angled') {
      chipStowed.className = 'strategy-chip angled';
      chipStowed.textContent = seatsFolded
        ? `✓ Boot Space: Fits tilted ~${Math.round(activeResult.angle)}° (seats folded)`
        : `✓ Boot Space: Fits tilted ~${Math.round(activeResult.angle)}° (seats in place)`;
    } else {
      chipStowed.className = 'strategy-chip colliding';
      chipStowed.textContent = (!seatsFolded && rawL <= selectedCar.floor_length_seats_folded)
        ? '✕ Boot Space: Needs seats folded flat'
        : '✕ Boot Space: Exceeds boot capacity';
    }
  }

  // Evaluate multi-item arrangements if itemQuantity > 1
  let multiPackFits = true;
  let multiPackArrangement = 'single';

  if (itemQuantity > 1) {
    const rot = activeResult.rot || { l: rawL, w: rawW, h: rawH };
    const sbsWidth = rot.w * itemQuantity + (itemQuantity - 1) * 1.5;
    const sbsFits = sbsWidth <= archWidth && rot.l <= floorLength && rot.h <= roofHeight;

    const stackedHeight = rot.h * itemQuantity + (itemQuantity - 1) * 1.5;
    const stackedFits = stackedHeight <= roofHeight && rot.w <= archWidth && rot.l <= floorLength;

    const ftbLength = rot.l * itemQuantity + (itemQuantity - 1) * 2;
    const ftbFits = ftbLength <= floorLength && rot.w <= archWidth && rot.h <= roofHeight;

    let sbsStackedFits = false;
    if (itemQuantity === 3) {
      sbsStackedFits = (rot.w * 2 + 1.5 <= archWidth) && (rot.h * 2 + 1.5 <= roofHeight) && (rot.l <= floorLength);
    }

    if (activeResult.status === 'colliding') {
      multiPackFits = false;
    } else if (sbsFits) {
      multiPackArrangement = 'side_by_side';
    } else if (stackedFits) {
      multiPackArrangement = 'stacked';
    } else if (ftbFits) {
      multiPackArrangement = 'front_to_back';
    } else if (sbsStackedFits) {
      multiPackArrangement = 'side_stacked';
    } else {
      multiPackFits = false;
    }

    if (!multiPackFits) {
      activeResult = {
        ...activeResult,
        mode: 'flat',
        status: 'colliding',
        heading: `${itemQuantity}× Items Exceed Boot Space`,
        instruction: `Packing ${itemQuantity}× units exceeds boot boundaries (${rot.l > floorLength ? `length ${rot.l} cm exceeds ${floorLength} cm floor` : (sbsWidth > archWidth ? `width ${Math.round(sbsWidth)} cm exceeds ${archWidth} cm wheel arches` : `height exceeds interior roof`)}). Consider folding rear seats or making multiple trips.`
      };
      if (resultBanner) {
        resultBanner.className = 'result-banner will-not-fit';
        resultBanner.textContent = `❌ ${itemQuantity}× Items Exceed Boot Space!`;
      }
      if (chipStowed) {
        chipStowed.className = 'strategy-chip colliding';
        chipStowed.textContent = `✕ Boot Space: Exceeds boot capacity (${itemQuantity}× items)`;
      }
      if (strategyHeading) strategyHeading.textContent = activeResult.heading;
      if (resultExplanation) resultExplanation.textContent = activeResult.instruction;
    } else {
      let arrangeLabel = 'Side-by-Side';
      if (multiPackArrangement === 'stacked') arrangeLabel = 'Stacked Vertically';
      else if (multiPackArrangement === 'front_to_back') arrangeLabel = 'Front-to-Back';
      else if (multiPackArrangement === 'side_stacked') arrangeLabel = '2 Side-by-Side + 1 On Top';

      activeResult.mode = 'flat';
      activeResult.instruction += ` (All ${itemQuantity}× items fit arranged ${arrangeLabel})`;
      if (resultBanner) {
        resultBanner.className = (activeResult.status === 'comfortable') ? 'result-banner fits-comfortable' : 'result-banner fits-tight';
        resultBanner.textContent = `🎉 Yes, All ${itemQuantity}× Items Fit (${arrangeLabel})!`;
      }
      if (strategyHeading) strategyHeading.textContent = activeResult.heading;
      if (resultExplanation) resultExplanation.textContent = activeResult.instruction;
    }
  }

  // Update Boot Volume Capacity Meter & Safety Advisory
  updateVolumeCapacityMeter(rawL, rawW, rawH, seatsFolded);
  updateSafetyAdvisory(rawL, rawW, rawH);

  update3DStudio(selectedCar, seatsFolded, activeResult);

  // Update Fleet Prompt Banner text
  if (fleetPromptText) {
    if (activeResult.status === 'colliding') {
      fleetPromptText.textContent = `Doesn't fit in your ${selectedCar.name}? See which cars in the garage CAN fit this`;
    } else if (seatsFolded) {
      fleetPromptText.textContent = `Fits with seats folded. See which cars can carry this with all seats UP`;
    } else {
      fleetPromptText.textContent = `Fits flat! Check how this item fits across all ${vehicles.length} cars`;
    }
  }
}

/* ==========================================================================
   THREE.JS 3D INTERACTIVE STUDIO (High-Fidelity CAD Cutaway Models)
   ========================================================================== */

let fallbackOrbit = {
  isDragging: false,
  prevX: 0,
  prevY: 0,
  radius: 410,
  theta: 0.78,
  phi: 1.25
};

function updateTailgateGasStruts() {
  if (!tailgateGasStruts || tailgateGasStruts.length === 0) return;
  const cosA = Math.cos(currentTailgateAngle);
  const sinA = Math.sin(currentTailgateAngle);
  const upVec = new THREE.Vector3(0, 1, 0);

  tailgateGasStruts.forEach(s => {
    const wx = s.pivotPos.x + (s.localTailMount.x * cosA - s.localTailMount.y * sinA);
    const wy = s.pivotPos.y + (s.localTailMount.x * sinA + s.localTailMount.y * cosA);
    const wz = s.localTailMount.z;
    const tailWorld = new THREE.Vector3(wx, wy, wz);

    const dir = new THREE.Vector3().subVectors(tailWorld, s.bodyMount);
    const totalLen = dir.length();
    if (totalLen < 1) return;
    dir.normalize();

    s.strutGroup.position.copy(s.bodyMount);
    s.strutGroup.quaternion.setFromUnitVectors(upVec, dir);

    const cylLen = totalLen * 0.58;
    const rodLen = totalLen * 0.52;
    s.cylMesh.scale.set(1, cylLen, 1);
    s.rodMesh.position.set(0, totalLen - rodLen, 0);
    s.rodMesh.scale.set(1, rodLen, 1);
    if (s.topBallMesh) {
      s.topBallMesh.position.set(0, totalLen, 0);
    }
    s.strutGroup.visible = currentTailgateAngle > 0.05;
  });
}

function getOpenTailgateAngle(bodyType) {
  if (bodyType === 'saloon') return 0.95;
  if (bodyType === 'estate') return 1.15;
  if (bodyType === 'suv') return 1.10;
  return 1.08;
}

function initThreeStudio() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const width = canvas.parentElement.clientWidth || 600;
  const height = canvas.parentElement.clientHeight || 480;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0e1726);

  camera = new THREE.PerspectiveCamera(36, width / height, 1, 5000);
  // Zoomed out to comfortably frame the complete car & open boot on initial load
  camera.position.set(245, 160, 245);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  if (typeof THREE.OrbitControls !== 'undefined') {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = (Math.PI / 2) + 0.04;
    controls.minDistance = 80;
    controls.maxDistance = 800;
    controls.target.set(-160, 55, 0);
    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      isControlsInteracting = true;
      requestRender();
    });
    controls.addEventListener('end', () => {
      isControlsInteracting = false;
      requestRender();
    });
  } else {
    initFallbackControls(canvas);
  }

  canvas.addEventListener('pointerdown', requestRender, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) requestRender();
  });

  // Friendly Showroom Studio Lighting
  const ambientLight = new THREE.AmbientLight(0x475569, 1.55);
  scene.add(ambientLight);

  // Key Sun (Rear-Right 3/4)
  const keySun = new THREE.DirectionalLight(0xfffaf0, 1.9);
  keySun.position.set(240, 360, 200);
  scene.add(keySun);

  // Front Key Light (Front-Left 3/4, beautifully illuminating the hood, grille, and headlights)
  const frontKey = new THREE.DirectionalLight(0xf8fafc, 1.9);
  frontKey.position.set(-450, 260, 220);
  scene.add(frontKey);

  // Front Fill Light (Front-Right 3/4, softening shadows across the front bumper)
  const frontFill = new THREE.DirectionalLight(0x94a3b8, 1.05);
  frontFill.position.set(-450, 180, -220);
  scene.add(frontFill);

  // Low Ground Glint / Rim Light for Wheels & Lower Splitter
  const rimLight = new THREE.DirectionalLight(0x64748b, 0.6);
  rimLight.position.set(-200, 20, 300);
  scene.add(rimLight);

  const rearHighlight = new THREE.DirectionalLight(0x94a3b8, 0.85);
  rearHighlight.position.set(260, 120, 0);
  scene.add(rearHighlight);

  // Studio Flank Key/Fill Lights (Illuminates passenger doors, character lines, and handles)
  flankFill = new THREE.DirectionalLight(0xf1f5f9, 1.35);
  flankFill.position.set(-160, 140, 480);
  scene.add(flankFill);

  flankFillOpposite = new THREE.DirectionalLight(0x94a3b8, 0.85);
  flankFillOpposite.position.set(-160, 140, -480);
  scene.add(flankFillOpposite);

  bootInteriorLight = new THREE.PointLight(0xffedd5, 1.8, 300);
  bootInteriorLight.position.set(20, 95, 0);
  scene.add(bootInteriorLight);

  // Precision Showroom Turntable Plinth (Centered dynamically under the active vehicle)
  plinthGroup = new THREE.Group();
  const plinthRadius = 310;
  const plinthGeo = new THREE.CylinderGeometry(plinthRadius, plinthRadius, 2.2, 72);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a, // Deep slate showroom turntable plinth
    roughness: 0.92,
    metalness: 0.05
  });
  const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
  plinthMesh.position.y = -1.1;
  plinthGroup.add(plinthMesh);

  // Brushed aluminum outer bevel trim ring
  const rimGeo = new THREE.CylinderGeometry(plinthRadius + 1.5, plinthRadius + 2.0, 2.0, 72, 1, true);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.85
  });
  const plinthRim = new THREE.Mesh(rimGeo, rimMat);
  plinthRim.position.y = -1.1;
  plinthGroup.add(plinthRim);

  // Subtle concentric inner turntable ring
  const ringGeo = new THREE.RingGeometry(plinthRadius - 18, plinthRadius - 16.5, 72);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x1e293b,
    side: THREE.DoubleSide
  });
  const plinthRing = new THREE.Mesh(ringGeo, ringMat);
  plinthRing.rotation.x = -Math.PI / 2;
  plinthRing.position.y = 0.05;
  plinthGroup.add(plinthRing);

  plinthGroup.position.set(-160, 0, 0);
  scene.add(plinthGroup);

  gridHelper = new THREE.GridHelper(800, 32, 0x1e293b, 0x0f172a);
  gridHelper.position.set(-160, -0.5, 0);
  scene.add(gridHelper);

  if (window.ResizeObserver && canvas.parentElement) {
    const ro = new ResizeObserver(() => {
      onWindowResize();
    });
    ro.observe(canvas.parentElement);
  }

  requestRender();
}

function initFallbackControls(canvas) {
  canvas.addEventListener('mousedown', (e) => {
    fallbackOrbit.isDragging = true;
    fallbackOrbit.prevX = e.clientX;
    fallbackOrbit.prevY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    fallbackOrbit.isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!fallbackOrbit.isDragging) return;
    const deltaX = e.clientX - fallbackOrbit.prevX;
    const deltaY = e.clientY - fallbackOrbit.prevY;
    fallbackOrbit.prevX = e.clientX;
    fallbackOrbit.prevY = e.clientY;

    fallbackOrbit.theta -= deltaX * 0.008;
    fallbackOrbit.phi = Math.max(0.08, Math.min(Math.PI / 2, fallbackOrbit.phi - deltaY * 0.008));
    updateCameraFromSpherical();
    requestRender();
  });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    fallbackOrbit.radius = Math.max(70, Math.min(500, fallbackOrbit.radius + e.deltaY * 0.3));
    updateCameraFromSpherical();
    requestRender();
  }, { passive: false });
}

function updateCameraFromSpherical() {
  if (!camera) return;
  const sinPhi = Math.sin(fallbackOrbit.phi);
  const cosPhi = Math.cos(fallbackOrbit.phi);
  const sinTheta = Math.sin(fallbackOrbit.theta);
  const cosTheta = Math.cos(fallbackOrbit.theta);

  const targetX = -75;
  const targetY = 55;
  const targetZ = 0;
  camera.position.x = targetX + (fallbackOrbit.radius * sinPhi * cosTheta);
  camera.position.y = targetY + (fallbackOrbit.radius * cosPhi);
  camera.position.z = targetZ + (fallbackOrbit.radius * sinPhi * sinTheta);
  camera.lookAt(targetX, targetY, targetZ);
}

function animateThree() {
  animFrameId = null;
  if (document.hidden) return;

  let shouldRender = needsRender;
  needsRender = false;
  let keepLooping = false;

  if (tailgatePivot) {
    const diff = targetTailgateAngle - currentTailgateAngle;
    if (Math.abs(diff) > 0.0005) {
      currentTailgateAngle += diff * 0.12;
      tailgatePivot.rotation.z = currentTailgateAngle;
      if (hatchParcelShelfGroup && selectedCar && selectedCar.body_type === 'hatchback') {
        const openA = getOpenTailgateAngle('hatchback');
        const frac = openA > 0 ? (currentTailgateAngle / openA) : 0;
        hatchParcelShelfGroup.rotation.z = Math.max(0, frac) * 0.38;
      }
      updateTailgateGasStruts();
      shouldRender = true;
      keepLooping = true;
    }
  }

  // Smooth Loading Ingress Animation
  if (isIngressSimulating) {
    ingressSimProgress += 0.007;
    if (ingressSimProgress >= 1.0) {
      ingressSimProgress = 1.0;
      isIngressSimulating = false;
      if (btnSimulateIngress) {
        btnSimulateIngress.classList.remove('playing');
        if (animBtnLabel) animBtnLabel.textContent = 'Watch Again';
      }
    } else {
      keepLooping = true;
    }
    updateCargoSimulationFrame(ingressSimProgress);
    shouldRender = true;
  }

  if (controls && controls.update()) {
    shouldRender = true;
    keepLooping = true;
  }

  if (isControlsInteracting || needsRender) {
    keepLooping = true;
  }

  if (shouldRender && renderer && scene && camera) {
    renderer.render(scene, camera);
  }

  if (keepLooping && !animFrameId) {
    animFrameId = requestAnimationFrame(animateThree);
  }
}

function onWindowResize() {
  if (!renderer || !camera) return;
  const canvas = document.getElementById('three-canvas');
  if (!canvas || !canvas.parentElement) return;

  const width = canvas.parentElement.clientWidth;
  const height = canvas.parentElement.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  requestRender();
}

function snapCamera(view) {
  if (!camera) return;

  const carCenterX = selectedCar ? (70 - selectedCar.overall_length + 70) / 2 : -160;
  const targetCenter = new THREE.Vector3(carCenterX, 55, 0);

  if (view === 'side') {
    fallbackOrbit.theta = Math.PI / 2;
    fallbackOrbit.phi = 1.48;
    fallbackOrbit.radius = 680;
  } else if (view === 'rear') {
    fallbackOrbit.theta = 0;
    fallbackOrbit.phi = 1.48;
    fallbackOrbit.radius = 340;
  } else if (view === 'top') {
    fallbackOrbit.theta = 0;
    fallbackOrbit.phi = 0.05;
    fallbackOrbit.radius = 720;
  } else if (view === 'ingress') {
    fallbackOrbit.theta = 0;
    fallbackOrbit.phi = 1.48;
    fallbackOrbit.radius = 160;
  } else {
    fallbackOrbit.theta = 0.78;
    fallbackOrbit.phi = 1.25;
    fallbackOrbit.radius = 480;
  }

  if (controls) {
    if (view === 'side') {
      camera.position.set(carCenterX, 60, 680);
      targetCenter.set(carCenterX, 60, 0);
    } else if (view === 'rear') {
      camera.position.set(260, 85, 0);
      targetCenter.set(carCenterX + 80, 65, 0);
    } else if (view === 'top') {
      camera.position.set(carCenterX, 720, 0);
      targetCenter.set(carCenterX, 50, 0);
    } else if (view === 'ingress') {
      camera.position.set(150, 90, 0);
      targetCenter.set(10, 65, 0);
    } else {
      camera.position.set(carCenterX + 350, 190, 260);
      targetCenter.set(carCenterX, 55, 0);
    }
    controls.target.copy(targetCenter);
    controls.update();
  } else {
    updateCameraFromSpherical();
  }
  requestRender();
}

/**
 * Procedural High-Fidelity 3D Wheel Assembly
 * (Hollow radial rubber tyre with sculpted tread shoulders, diamond-cut bi-tone alloy spokes,
 * concave wheel barrel, machined rim flange, 5 chrome lug bolts, ventilated disc rotor & red caliper)
 */
function createWheel3D(radius = 30, width = 22, isSUV = false) {
  const wheelGroup = new THREE.Group();

  const halfW = width / 2;
  const rimRadius = isSUV ? radius * 0.68 : radius * 0.74;

  // Materials
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x121722, // Deep matte vulcanized tire rubber
    roughness: 0.94,
    metalness: 0.05
  });

  const alloyMachinedMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc, // Diamond-cut brilliant silver machined face
    metalness: 0.95,
    roughness: 0.14
  });

  const alloyDarkPocketMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a, // Gloss black / anthracite spoke pocket contrast
    metalness: 0.85,
    roughness: 0.3
  });

  const barrelMat = new THREE.MeshStandardMaterial({
    color: 0x151e2e, // Dark metallic barrel cavity
    metalness: 0.88,
    roughness: 0.35,
    side: THREE.DoubleSide
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.98,
    roughness: 0.08
  });

  const rotorMat = new THREE.MeshStandardMaterial({
    color: 0xa8b4c4,
    map: getBrakeRotorTexture(),
    bumpMap: getBrakeRotorTexture(),
    bumpScale: 0.35,
    metalness: 0.95,
    roughness: 0.22,
    side: THREE.DoubleSide
  });

  const caliperMat = new THREE.MeshStandardMaterial({
    color: 0xef4444, // Gloss Brembo race red
    roughness: 0.2,
    metalness: 0.3
  });

  // 1. TYRE: Continuous smooth vulcanized rubber tread & sidewalls with authentic performance grooves
  const treadMat = new THREE.MeshStandardMaterial({
    color: 0x161d28,
    map: getTireTreadTexture(),
    bumpMap: getTireTreadTexture(),
    bumpScale: 0.70,
    roughness: 0.90,
    metalness: 0.06
  });
  const treadGeo = new THREE.CylinderGeometry(radius, radius, width, 40, 1, true);
  const tread = new THREE.Mesh(treadGeo, treadMat);
  tread.rotation.x = Math.PI / 2;
  wheelGroup.add(tread);

  // Outer Tyre Sidewall Face Ring with embossed typography & bead
  const sidewallMat = new THREE.MeshStandardMaterial({
    color: 0x141a24,
    map: getTireSidewallTexture(),
    roughness: 0.92,
    metalness: 0.05
  });
  const sidewallGeo = new THREE.RingGeometry(rimRadius, radius, 40);
  const sidewall = new THREE.Mesh(sidewallGeo, sidewallMat);
  sidewall.position.z = halfW;
  wheelGroup.add(sidewall);

  // Inner Tyre Sidewall Face Ring (back of wheel)
  const innerSidewall = new THREE.Mesh(sidewallGeo, tireMat);
  innerSidewall.position.z = -halfW;
  innerSidewall.rotation.y = Math.PI;
  wheelGroup.add(innerSidewall);

  // 2. MACHINED ALLOY WHEEL RIM LIP / FLANGE
  const rimFlangeGeo = new THREE.TorusGeometry(rimRadius, 1.1, 14, 40);
  const rimFlange = new THREE.Mesh(rimFlangeGeo, alloyMachinedMat);
  rimFlange.position.z = halfW - 0.2;
  wheelGroup.add(rimFlange);

  // Inner Rim Lip
  const innerRimFlange = new THREE.Mesh(rimFlangeGeo, barrelMat);
  innerRimFlange.position.z = -halfW + 0.2;
  wheelGroup.add(innerRimFlange);

  // 3. DEEP CONCAVE WHEEL BARREL
  const barrelGeo = new THREE.CylinderGeometry(rimRadius - 0.5, rimRadius - 0.8, width - 1.2, 36, 1, true);
  const barrel = new THREE.Mesh(barrelGeo, barrelMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = 0;
  wheelGroup.add(barrel);

  // 4. VENTILATED CROSS-DRILLED BRAKE ROTOR DISC (Visible through open spokes)
  const rotorRadius = rimRadius * 0.76;
  const rotorGeo = new THREE.CylinderGeometry(rotorRadius, rotorRadius, 1.6, 32);
  const rotor = new THREE.Mesh(rotorGeo, rotorMat);
  rotor.rotation.x = Math.PI / 2;
  rotor.position.z = halfW - 5.0;
  wheelGroup.add(rotor);

  // Rotor Center Hat (Iron bell hub)
  const hatGeo = new THREE.CylinderGeometry(rotorRadius * 0.44, rotorRadius * 0.44, 2.6, 24);
  const hatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.6 });
  const hat = new THREE.Mesh(hatGeo, hatMat);
  hat.rotation.x = Math.PI / 2;
  hat.position.z = halfW - 4.5;
  wheelGroup.add(hat);

  // Sport Red Caliper: Curving naturally around the top-front perimeter of the rotor (~115° position)
  const caliperGroup = new THREE.Group();
  const calCenterAngle = Math.PI * 0.64;
  const calArcSpan = 0.38; // ~22° curvature hugging rotor outer rim

  // Curved caliper arch segments following rotor contour
  for (let s = 0; s < 4; s++) {
    const segT = (s / 3) - 0.5;
    const segAngle = calCenterAngle + (segT * calArcSpan);
    const segR = rotorRadius * 0.96;
    const segGeo = new THREE.BoxGeometry(3.2, 4.2, 3.6);
    const segMesh = new THREE.Mesh(segGeo, caliperMat);
    segMesh.position.set(Math.cos(segAngle) * segR, Math.sin(segAngle) * segR, halfW - 4.2);
    segMesh.rotation.z = segAngle + (Math.PI / 2);
    caliperGroup.add(segMesh);
  }

  // Dual Twin Hydraulic Piston Bosses on outer caliper face
  [-0.10, 0.10].forEach(pOffset => {
    const pAngle = calCenterAngle + pOffset;
    const pR = rotorRadius * 0.94;
    const pGeo = new THREE.CylinderGeometry(1.5, 1.5, 1.0, 16);
    const pMesh = new THREE.Mesh(pGeo, caliperMat);
    pMesh.rotation.x = Math.PI / 2;
    pMesh.position.set(Math.cos(pAngle) * pR, Math.sin(pAngle) * pR, halfW - 2.1);
    caliperGroup.add(pMesh);
  });

  // Dark Brake Pad Bridge / Retention Clip in the center recess
  const clipGeo = new THREE.BoxGeometry(1.2, 3.8, 2.0);
  const clipMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 });
  const clipMesh = new THREE.Mesh(clipGeo, clipMat);
  const clipR = rotorRadius * 0.96;
  clipMesh.position.set(Math.cos(calCenterAngle) * clipR, Math.sin(calCenterAngle) * clipR, halfW - 3.6);
  clipMesh.rotation.z = calCenterAngle + (Math.PI / 2);
  caliperGroup.add(clipMesh);

  wheelGroup.add(caliperGroup);

  // 5. DIAMOND-CUT BI-TONE ALLOY SPOKES (Sculpted 5-Twin Spoke Sport Design)
  const spokeGroup = new THREE.Group();
  const numSpokes = isSUV ? 6 : 5;

  for (let i = 0; i < numSpokes; i++) {
    const angle = (i * Math.PI * 2) / numSpokes;
    const pairGroup = new THREE.Group();
    pairGroup.rotation.z = angle;

    // Twin spoke pair angled slightly
    [-0.075, 0.075].forEach(offsetAngle => {
      const singleSpokeGroup = new THREE.Group();
      singleSpokeGroup.rotation.z = offsetAngle;

      const spokeLen = rimRadius - 2.0;

      // Machined Silver Top Face
      const spokeTopGeo = new THREE.BoxGeometry(2.4, spokeLen, 1.4);
      const spokeTop = new THREE.Mesh(spokeTopGeo, alloyMachinedMat);
      spokeTop.position.set(0, (spokeLen / 2) + 2.0, halfW - 0.7);
      // Subtle concave angle (spokes dip slightly toward center hub)
      spokeTop.rotation.x = -0.06;
      singleSpokeGroup.add(spokeTop);

      // Dark Contrast Pocket Underneath
      const spokeDarkGeo = new THREE.BoxGeometry(3.6, spokeLen + 0.5, 1.8);
      const spokeDark = new THREE.Mesh(spokeDarkGeo, alloyDarkPocketMat);
      spokeDark.position.set(0, (spokeLen / 2) + 2.0, halfW - 1.8);
      spokeDark.rotation.x = -0.06;
      singleSpokeGroup.add(spokeDark);

      pairGroup.add(singleSpokeGroup);
    });

    spokeGroup.add(pairGroup);
  }
  wheelGroup.add(spokeGroup);

  // 6. CENTER WHEEL HUB CAP & 5 CHROME LUG BOLTS
  const centerCapGeo = new THREE.CylinderGeometry(rimRadius * 0.28, rimRadius * 0.26, 2.4, 24);
  const centerCapMat = new THREE.MeshStandardMaterial({
    color: 0x090e17,
    roughness: 0.2,
    metalness: 0.8
  });
  const centerCap = new THREE.Mesh(centerCapGeo, centerCapMat);
  centerCap.rotation.x = Math.PI / 2;
  centerCap.position.z = halfW - 0.8;
  wheelGroup.add(centerCap);

  // Chrome Center Badge Ring
  const badgeRingGeo = new THREE.TorusGeometry(rimRadius * 0.16, 0.45, 12, 24);
  const badgeRing = new THREE.Mesh(badgeRingGeo, chromeMat);
  badgeRing.position.z = halfW + 0.3;
  wheelGroup.add(badgeRing);

  // 5 Hexagonal Chrome Lug Bolts in a 5-hole circular pattern
  const boltCircleR = rimRadius * 0.38;
  for (let b = 0; b < 5; b++) {
    const bAngle = (b * Math.PI * 2) / 5;
    const boltGeo = new THREE.CylinderGeometry(0.85, 0.85, 1.4, 6);
    const bolt = new THREE.Mesh(boltGeo, chromeMat);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(Math.cos(bAngle) * boltCircleR, Math.sin(bAngle) * boltCircleR, halfW - 0.7);
    wheelGroup.add(bolt);
  }

  return wheelGroup;
}

/**
 * Creates authentic front bucket seats with ergonomic contouring, lateral bolsters,
 * elevated seat base pedestal, and adjustable headrest on chrome support posts.
 */
function createSeat3D(width = 44, riserHeight = 22, isReclinedFlat = false) {
  const seatGroup = new THREE.Group();
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x121b2b, roughness: 0.75 });
  const bolsterMat = new THREE.MeshStandardMaterial({ color: 0x0c1320, roughness: 0.85 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.12 });

  // 1. Lower Seat Mounting Pedestal & Slider Rails (raising seat from bare floor pan)
  const riserGeo = new THREE.BoxGeometry(38, riserHeight, width - 6);
  const riser = new THREE.Mesh(riserGeo, bolsterMat);
  riser.position.set(0, riserHeight / 2, 0);
  seatGroup.add(riser);

  // Twin Chrome Seat Slider Runner Rails
  [-1, 1].forEach(side => {
    const railGeo = new THREE.BoxGeometry(42, 2.5, 2.5);
    const rail = new THREE.Mesh(railGeo, chromeMat);
    rail.position.set(0, 1.25, side * ((width / 2) - 4));
    seatGroup.add(rail);
  });

  // 2. Sculpted Ergonomic Seat Cushion (thigh support + lateral thigh bolsters)
  const cushionThick = 9;
  const cushionY = riserHeight + (cushionThick / 2);
  const cushionLen = 42;
  const cushionGeo = new THREE.BoxGeometry(cushionLen, cushionThick, width - 4);
  const cushion = new THREE.Mesh(cushionGeo, seatMat);
  cushion.position.set(0, cushionY, 0);
  seatGroup.add(cushion);

  // Lateral Thigh Bolsters on Cushion
  [-1, 1].forEach(side => {
    const bolsterGeo = new THREE.BoxGeometry(cushionLen - 2, 5, 4.5);
    const bolster = new THREE.Mesh(bolsterGeo, bolsterMat);
    bolster.position.set(0, cushionY + 3.5, side * ((width / 2) - 3.5));
    seatGroup.add(bolster);
  });

  // 3. Ergonomic Sport Seat Back (tall 58 cm backrest seamlessly aligned with base)
  const backHeight = 58;
  const backThick = 9.0;
  // Natural upright recline is -0.12 rad. If reclined flat, backrest reclines back flat (+X) into rear footwell:
  const reclineAngle = isReclinedFlat ? -1.45 : -0.12;
  // Backrest base rear face is perfectly flush with the rear edge of cushion (+21)
  const backBaseX = (cushionLen / 2) - (backThick / 2);
  const backBaseY = riserHeight + cushionThick;

  const backX = backBaseX + (backHeight / 2) * Math.sin(-reclineAngle);
  const backY = backBaseY + (backHeight / 2) * Math.cos(-reclineAngle) - 1;

  const backGeo = new THREE.BoxGeometry(backThick, backHeight, width - 6);
  const back = new THREE.Mesh(backGeo, seatMat);
  back.position.set(backX, backY, 0);
  back.rotation.z = reclineAngle;
  addCadEdges(back, 0x38bdf8);
  seatGroup.add(back);

  // Lateral Torso / Kidney Bolsters on Backrest
  [-1, 1].forEach(side => {
    const torsoBolsterGeo = new THREE.BoxGeometry(backThick + 2, backHeight * 0.72, 4.5);
    const torsoBolster = new THREE.Mesh(torsoBolsterGeo, bolsterMat);
    torsoBolster.position.set(backX - 0.5, backY - 3, side * ((width / 2) - 4.5));
    torsoBolster.rotation.z = reclineAngle;
    seatGroup.add(torsoBolster);
  });

  // 4. Adjustable Ergonomic Headrest on Dual Chrome Steel Posts
  const backTopX = backBaseX + backHeight * Math.sin(-reclineAngle);
  const backTopY = backBaseY + backHeight * Math.cos(-reclineAngle);

  // Dual Chrome Steel Posts extending out of backrest top angled naturally
  [-5, 5].forEach(offsetZ => {
    const postGeo = new THREE.CylinderGeometry(0.7, 0.7, 5.5, 12);
    const post = new THREE.Mesh(postGeo, chromeMat);
    post.position.set(backTopX - 1.5, backTopY + 2.0, offsetZ);
    post.rotation.z = isReclinedFlat ? reclineAngle : -0.04;
    seatGroup.add(post);
  });

  // Ergonomic Headrest Pillow
  const headrestGeo = new THREE.BoxGeometry(8.5, 13.0, 21);
  const headrest = new THREE.Mesh(headrestGeo, seatMat);
  headrest.position.set(backTopX - 2.5, backTopY + 6.0, 0);
  headrest.rotation.z = isReclinedFlat ? reclineAngle : -0.02; // Upright / slight forward ergonomic angle
  seatGroup.add(headrest);

  // Soft Front Padded Cushion Face
  const headPadGeo = new THREE.BoxGeometry(2.0, 11.0, 18);
  const headPad = new THREE.Mesh(headPadGeo, bolsterMat);
  headPad.position.set(backTopX - 6.5, backTopY + 6.0, 0);
  headPad.rotation.z = isReclinedFlat ? reclineAngle : -0.02;
  seatGroup.add(headPad);

  return seatGroup;
}

/**
 * Creates modern dashboard cockpit, digital cluster binnacle, center infotainment,
 * center console tunnel, and sport 3-spoke steering wheel (visible through CAD cutaway).
 */
function createCockpit3D(cabinWidth, cowlX, cowlY, beltY, frontSeatsX, cabinFloorY, totalCarWidth, seatCushionY) {
  const cockpitGroup = new THREE.Group();

  const dashMat = new THREE.MeshStandardMaterial({ color: 0x0c121d, roughness: 0.82 });
  const dashTrimMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.35 });
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0284c7,
    emissiveIntensity: 0.85,
    roughness: 0.1
  });
  const chromeMatLocal = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.12 });

  const driverZ = -((totalCarWidth / 4) - 6);

  // 1. AUTHENTIC DASHBOARD DECK & INSTRUMENT PANEL
  // Modern automotive dashboard depth from base of windshield (cowl) to driver fascia is ~30 cm.
  const ipDepth = 32;
  const dashFrontX = cowlX;
  const dashFaceX = cowlX + ipDepth; // Driver-facing dashboard edge / fascia
  const dashCenterX = cowlX + (ipDepth / 2);
  const ipHeight = 16; // Sleek 16 cm sculpted dashboard fascia
  const ipWidth = cabinWidth - 6;
  const ipCenterY = cowlY - (ipHeight / 2);

  // Main Dashboard Sculpted Body
  const ipGeo = new THREE.BoxGeometry(ipDepth, ipHeight, ipWidth);
  const ipMesh = new THREE.Mesh(ipGeo, dashMat);
  ipMesh.position.set(dashCenterX, ipCenterY, 0);
  addCadEdges(ipMesh, 0x38bdf8);
  cockpitGroup.add(ipMesh);

  // Forward Firewall / Slanted Toe-board (seals front engine bulkhead to floor)
  const firewallHeight = ipCenterY - (ipHeight / 2) - cabinFloorY;
  if (firewallHeight > 2) {
    const firewallGeo = new THREE.BoxGeometry(8, firewallHeight, ipWidth - 4);
    const firewall = new THREE.Mesh(firewallGeo, dashMat);
    firewall.position.set(cowlX + 4, cabinFloorY + (firewallHeight / 2), 0);
    cockpitGroup.add(firewall);
  }

  // Slim Defroster Vent Strip at windshield base
  const defrosterGeo = new THREE.BoxGeometry(4.0, 1.2, ipWidth - 8);
  const defroster = new THREE.Mesh(defrosterGeo, dashTrimMat);
  defroster.position.set(cowlX + 2.5, cowlY + 0.6, 0);
  cockpitGroup.add(defroster);

  // Air Vent Horizon Strip along dashboard fascia
  const ventStripGeo = new THREE.BoxGeometry(1.2, 2.5, ipWidth - 10);
  const ventStrip = new THREE.Mesh(ventStripGeo, dashTrimMat);
  ventStrip.position.set(dashFaceX + 0.6, ipCenterY + 1.0, 0);
  cockpitGroup.add(ventStrip);

  // 2. ERGONOMIC STEERING WHEEL & SHROUD
  // Steering wheel hub extends ~14 cm directly forward from dashboard fascia
  const wheelX = dashFaceX + 14;
  const wheelY = seatCushionY + 22; // Comfortable driving height clearing knees

  // Steering Column Shroud: sleek 14 cm enclosure connecting dashboard fascia to steering wheel hub
  const colOriginX = dashFaceX - 1;
  const colOriginY = ipCenterY - 3;
  const colSpanX = wheelX - colOriginX; // ~15 cm
  const colSpanY = wheelY - colOriginY;
  const colLen = Math.hypot(colSpanX, colSpanY);
  const colAngle = Math.atan2(colSpanY, colSpanX);

  const colGeo = new THREE.BoxGeometry(colLen, 6.5, 7.5);
  const colMesh = new THREE.Mesh(colGeo, dashTrimMat);
  colMesh.position.set(colOriginX + (colSpanX / 2), colOriginY + (colSpanY / 2), driverZ);
  colMesh.rotation.z = colAngle;
  addCadEdges(colMesh, 0x38bdf8);
  cockpitGroup.add(colMesh);

  // Dual Turn Signal & Wiper Stalks on steering column
  [-4.5, 4.5].forEach(sz => {
    const stalkGeo = new THREE.CylinderGeometry(0.5, 0.5, 6.5, 8);
    const stalk = new THREE.Mesh(stalkGeo, chromeMatLocal);
    stalk.rotation.x = Math.PI / 2;
    stalk.position.set(wheelX - 3.5, wheelY + 0.5, driverZ + sz);
    cockpitGroup.add(stalk);
  });

  // Sport 3-Spoke Steering Wheel
  const steerGroup = new THREE.Group();
  steerGroup.position.set(wheelX, wheelY, driverZ);
  steerGroup.rotation.y = Math.PI / 2;
  steerGroup.rotation.x = -0.32; // ~18° natural driver rake

  const rimGeo = new THREE.TorusGeometry(11.5, 1.35, 14, 32);
  const rim = new THREE.Mesh(rimGeo, dashMat);
  steerGroup.add(rim);

  const hubGeo = new THREE.CylinderGeometry(3.5, 3.5, 2.6, 16);
  const hub = new THREE.Mesh(hubGeo, dashTrimMat);
  hub.rotation.x = Math.PI / 2;
  steerGroup.add(hub);

  // Chrome Emblem on Hub Center
  const emblemGeo = new THREE.CylinderGeometry(1.8, 1.8, 2.8, 16);
  const emblem = new THREE.Mesh(emblemGeo, chromeMatLocal);
  emblem.rotation.x = Math.PI / 2;
  steerGroup.add(emblem);

  [-Math.PI / 6, Math.PI / 6, -Math.PI / 2].forEach(angle => {
    const spokeGeo = new THREE.BoxGeometry(2.0, 10.0, 1.4);
    const spoke = new THREE.Mesh(spokeGeo, dashTrimMat);
    spoke.position.set(Math.sin(angle) * 5.0, Math.cos(angle) * 5.0, 0);
    spoke.rotation.z = -angle;
    steerGroup.add(spoke);
  });
  cockpitGroup.add(steerGroup);

  // 3. INTEGRATED DRIVER'S INSTRUMENT CLUSTER BINNACLE (on top of dashboard ahead of driver)
  const binnacleLen = 14;
  const binnacleHeight = 8.5;
  const binnacleWidth = 20;
  const binnacleGeo = new THREE.BoxGeometry(binnacleLen, binnacleHeight, binnacleWidth);
  const binnacle = new THREE.Mesh(binnacleGeo, dashMat);
  binnacle.position.set(dashFaceX - (binnacleLen / 2), cowlY + (binnacleHeight / 2) - 1, driverZ);
  addCadEdges(binnacle, 0x38bdf8);
  cockpitGroup.add(binnacle);

  // Glowing Virtual Cockpit Digital Instrument Display
  const gaugeGeo = new THREE.PlaneGeometry(15, 6.5);
  const gauge = new THREE.Mesh(gaugeGeo, screenMat);
  gauge.position.set(dashFaceX + 0.2, cowlY + (binnacleHeight / 2) - 1, driverZ);
  gauge.rotation.y = Math.PI / 2;
  cockpitGroup.add(gauge);

  // 4. CENTER WATERFALL STACK & FLOATING INFOTAINMENT TOUCHSCREEN
  const stackWidth = 18;
  const stackGeo = new THREE.BoxGeometry(8, ipHeight + 6, stackWidth);
  const stack = new THREE.Mesh(stackGeo, dashTrimMat);
  stack.position.set(dashFaceX - 3, ipCenterY - 3, 0);
  cockpitGroup.add(stack);

  // Floating Widescreen Center Touchscreen (angled slightly towards UK driver)
  const centerScreenGeo = new THREE.BoxGeometry(2.2, 8.5, 19);
  const centerScreen = new THREE.Mesh(centerScreenGeo, screenMat);
  centerScreen.position.set(dashFaceX + 1.8, ipCenterY + 4.5, 0);
  centerScreen.rotation.y = -0.15;
  cockpitGroup.add(centerScreen);

  // 5. CONTINUOUS CENTER CONSOLE TUNNEL
  const tunnelFrontX = dashFaceX - 2;
  const tunnelRearX = frontSeatsX + 16;
  const tunnelLen = Math.abs(tunnelRearX - tunnelFrontX);
  const tunnelHeight = Math.max(14, seatCushionY - cabinFloorY - 2);
  const tunnelGeo = new THREE.BoxGeometry(tunnelLen, tunnelHeight, 16);
  const tunnel = new THREE.Mesh(tunnelGeo, dashTrimMat);
  tunnel.position.set((tunnelFrontX + tunnelRearX) / 2, cabinFloorY + (tunnelHeight / 2), 0);
  addCadEdges(tunnel, 0x38bdf8);
  cockpitGroup.add(tunnel);

  // Modern Electronic Drive Selector on Tunnel Deck
  const shifterGeo = new THREE.BoxGeometry(4.5, 4.0, 3.5);
  const shifter = new THREE.Mesh(shifterGeo, dashMat);
  shifter.position.set(frontSeatsX - 10, cabinFloorY + tunnelHeight + 2, 0);
  cockpitGroup.add(shifter);

  // Dual Cupholder Inserts on Tunnel Deck
  [-3.0, 3.0].forEach(cz => {
    const cupRim = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 2.5, 1.0, 16),
      chromeMatLocal
    );
    cupRim.position.set(frontSeatsX - 3, cabinFloorY + tunnelHeight + 0.5, cz);
    cockpitGroup.add(cupRim);
  });

  // Padded Center Armrest between front seats
  const armrestLen = 22;
  const armrestHeight = 6.5;
  const armrestGeo = new THREE.BoxGeometry(armrestLen, armrestHeight, 15);
  const armrest = new THREE.Mesh(armrestGeo, dashMat);
  armrest.position.set(frontSeatsX + 4, cabinFloorY + tunnelHeight + (armrestHeight / 2) + 0.5, 0);
  cockpitGroup.add(armrest);

  // 6. DRIVER FOOTWELL PEDALS (Accelerator & Brake in driver's footwell)
  [-3.2, 3.2].forEach((pz, idx) => {
    const pedalGeo = new THREE.BoxGeometry(1.2, idx === 0 ? 5.5 : 4.0, 3.0);
    const pedal = new THREE.Mesh(pedalGeo, chromeMatLocal);
    pedal.position.set(cowlX + 12, cabinFloorY + 4.5, driverZ + pz);
    pedal.rotation.z = -0.35;
    cockpitGroup.add(pedal);
  });

  return cockpitGroup;
}

/**
 * Creates an upright semi-cylindrical wheel arch tub for the interior cargo bay.
 * Arches smoothly over the rear wheel in the XY plane with flat bottom on the cargo floor.
 */
function createRoundedWheelArchTub(tubLen = 38, tubHeight = 12, depth = 16, isGhost = false) {
  const tubShape = new THREE.Shape();
  // Elongated rounded wheel housing sitting on floor at Y=0, curving smoothly over rear wheel
  const halfL = tubLen / 2;
  const cornerR = Math.min(5, tubHeight * 0.45);
  tubShape.moveTo(-halfL, 0);
  tubShape.lineTo(-halfL, tubHeight - cornerR);
  tubShape.quadraticCurveTo(-halfL, tubHeight, -halfL + cornerR, tubHeight);
  tubShape.lineTo(halfL - cornerR, tubHeight);
  tubShape.quadraticCurveTo(halfL, tubHeight, halfL, tubHeight - cornerR);
  tubShape.lineTo(halfL, 0);
  tubShape.closePath();

  const tubGeo = new THREE.ExtrudeGeometry(tubShape, {
    depth: depth,
    bevelEnabled: true,
    bevelSize: 0.6,
    bevelThickness: 0.6,
    bevelSegments: 2
  });

  const tubMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
    color: 0x141f30, // Dark anthracite carpeted boot lining
    roughness: 0.88,
    metalness: 0.08,
    transparent: isGhost,
    opacity: isGhost ? 0.70 : 1.0
  }), 1.0, 0.70);

  const tubMesh = new THREE.Mesh(tubGeo, tubMat);
  // Subtle carpet trim contour (soft darker tone, no bright glow through exterior flank)
  addCadEdges(tubMesh, 0x1e3a5f, 32);
  return tubMesh;
}

function tagXRayMaterial(mat, solidOpacity, ghostOpacity, solidTransparent = false, ghostTransparent = true) {
  if (!mat) return mat;
  mat.userData = mat.userData || {};
  mat.userData.xray = { solidOpacity, ghostOpacity, solidTransparent, ghostTransparent };
  return mat;
}

function applyXRayMode(isGhost) {
  if (!car3DGroup) return;
  const seenMats = new Set();
  car3DGroup.traverse(child => {
    if (child.userData && child.userData.isCadEdge) {
      child.visible = isGhost;
    }
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach(mat => {
        if (!mat || seenMats.has(mat)) return;
        seenMats.add(mat);
        const xr = mat.userData && mat.userData.xray;
        if (xr) {
          const nextTransparent = isGhost ? xr.ghostTransparent : xr.solidTransparent;
          const nextOpacity = isGhost ? xr.ghostOpacity : xr.solidOpacity;
          if (mat.transparent !== nextTransparent) {
            mat.transparent = nextTransparent;
            mat.needsUpdate = true;
          }
          mat.opacity = nextOpacity;
        }
      });
    }
  });
  requestRender();
}

/**
 * Helper to add precision CAD edge highlight lines to a mesh.
 * Created once and toggled via visibility so switching See Inside mode is instant.
 */
function addCadEdges(mesh, color = 0x3b82f6, thresholdAngle = 30) {
  if (!mesh || !mesh.geometry) return;
  const edges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.14
  }));
  line.userData.isCadEdge = true;
  line.visible = xRayMode < 0.85;
  mesh.add(line);
}

// -------------------------------------------------------------
// Soft Ambient Occlusion Contact Shadow Generators
// -------------------------------------------------------------
let _softShadowTexture = null;
function getSoftShadowTexture() {
  if (_softShadowTexture) return _softShadowTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  
  // Radial gradient with cubic falloff for realistic ground contact ambient occlusion
  const grad = ctx.createRadialGradient(128, 128, 15, 128, 128, 120);
  grad.addColorStop(0, 'rgba(3, 7, 18, 0.86)');
  grad.addColorStop(0.35, 'rgba(3, 7, 18, 0.60)');
  grad.addColorStop(0.70, 'rgba(3, 7, 18, 0.20)');
  grad.addColorStop(1, 'rgba(3, 7, 18, 0.0)');
  
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  
  _softShadowTexture = new THREE.CanvasTexture(canvas);
  return _softShadowTexture;
}

let _tireShadowTexture = null;
function getTireShadowTexture() {
  if (_tireShadowTexture) return _tireShadowTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 58);
  grad.addColorStop(0, 'rgba(2, 6, 14, 0.90)');
  grad.addColorStop(0.42, 'rgba(2, 6, 14, 0.50)');
  grad.addColorStop(1, 'rgba(2, 6, 14, 0.0)');
  
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  
  _tireShadowTexture = new THREE.CanvasTexture(canvas);
  return _tireShadowTexture;
}

/**
 * Main 3D Studio Update: Generates 1:1 scale authentic CAD vehicle body types,
 * distinctive greenhouses (Estate D-pillars, Saloon 3-box trunk deck, SUV cladding),
 * sculpted aerodynamic hood, jewel-like LED headlights, curved bumpers with lower air intakes,
 * detailed cockpit, side mirrors, interior carpet bay, toggleable boot, and multi-angle cargo placement.
 */
// ============================================================================
// WATER-TIGHT 3D GLB ARCHETYPE LOADER & 1:1 CAD STATION MORPHER (Option 1)
// ============================================================================
const glbModelCache = {};
const glbLoadingPromises = {};
let _lastStudioCallArgs = null;
let _idleGlbPrefetchScheduled = false;

function scheduleIdleGlbPrefetch(excludeBodyType) {
  if (_idleGlbPrefetchScheduled) return;
  _idleGlbPrefetchScheduled = true;
  const remaining = ['hatchback', 'saloon', 'estate', 'suv'].filter(bt => bt !== excludeBodyType && !glbModelCache[bt]);
  if (remaining.length === 0) return;

  const scheduleNext = (idx) => {
    if (idx >= remaining.length) return;
    const run = () => {
      ensureCarGlbLoaded(remaining[idx]).then(() => scheduleNext(idx + 1));
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 4000 });
    } else {
      setTimeout(run, 2500);
    }
  };
  scheduleNext(0);
}

function ensureCarGlbLoaded(bodyType) {
  if (glbModelCache[bodyType]) return Promise.resolve(glbModelCache[bodyType]);
  if (glbLoadingPromises[bodyType]) return glbLoadingPromises[bodyType];
  if (typeof THREE === 'undefined' || !THREE.GLTFLoader) return Promise.resolve(null);

  const loader = new THREE.GLTFLoader();
  glbLoadingPromises[bodyType] = new Promise((resolve) => {
    loader.load(
      `${BASE_PATH}models/${bodyType}.glb?v=${MODEL_VERSION}`,
      (gltf) => {
        const refDims = (
          (gltf.parser && gltf.parser.json && gltf.parser.json.asset && gltf.parser.json.asset.extras && gltf.parser.json.asset.extras.refDims) ||
          (gltf.scene && gltf.scene.children[0] && gltf.scene.children[0].userData && gltf.scene.children[0].userData.refDims) ||
          null
        );
        glbModelCache[bodyType] = { scene: gltf.scene, refDims };
        if (_lastStudioCallArgs && _lastStudioCallArgs.car && _lastStudioCallArgs.car.body_type === bodyType) {
          lastBuiltCarKey = '';
          update3DStudio(_lastStudioCallArgs.car, _lastStudioCallArgs.seatsFolded, _lastStudioCallArgs.fitResult);
        }
        scheduleIdleGlbPrefetch(bodyType);
        resolve(glbModelCache[bodyType]);
      },
      undefined,
      (err) => {
        console.warn(`Failed to load ${BASE_PATH}models/${bodyType}.glb:`, err);
        resolve(null);
      }
    );
  });
  return glbLoadingPromises[bodyType];
}

function pwLinearMap(val, srcArr, dstArr) {
  if (val <= srcArr[0]) return dstArr[0] + (val - srcArr[0]);
  const last = srcArr.length - 1;
  if (val >= srcArr[last]) return dstArr[last] + (val - srcArr[last]);
  for (let i = 0; i < last; i++) {
    if (val >= srcArr[i] && val <= srcArr[i + 1]) {
      const span = srcArr[i + 1] - srcArr[i];
      const t = span > 1e-6 ? (val - srcArr[i]) / span : 0;
      return dstArr[i] + t * (dstArr[i + 1] - dstArr[i]);
    }
  }
  return val;
}

function morphGlbGeometryToCar(srcGeo, ref, tgt, isTailgateNode) {
  const geo = srcGeo.clone();
  const posAttr = geo.attributes.position;
  if (!posAttr || !ref) return geo;

  const isSaloon = tgt.bodyType === 'saloon';
  const refPivX = isSaloon ? ref.deckFrontX : ref.roofRearX;
  const refPivY = isSaloon ? ref.beltY : ref.roofRearY;
  const tgtPivX = isSaloon ? tgt.deckFrontX : tgt.roofRearX;
  const tgtPivY = isSaloon ? tgt.beltY : tgt.roofRearY;

  const refLX = [
    ref.carFrontX - 20,
    ref.carFrontX,
    ref.frontWheelX - ref.wheelArchR,
    ref.frontWheelX + ref.wheelArchR,
    ref.cowlX,
    ref.bPillarX,
    ref.rearWheelX - ref.wheelArchR,
    ref.rearWheelX + ref.wheelArchR,
    ref.rearSillX,
    ref.rearBumperX,
    ref.rearBumperX + 20
  ];
  const tgtLX = [
    tgt.carFrontX - 20,
    tgt.carFrontX,
    tgt.frontWheelX - tgt.wheelArchR,
    tgt.frontWheelX + tgt.wheelArchR,
    tgt.cowlX,
    tgt.bPillarX,
    tgt.rearWheelX - tgt.wheelArchR,
    tgt.rearWheelX + tgt.wheelArchR,
    tgt.rearSillX,
    tgt.rearBumperX,
    tgt.rearBumperX + 20
  ];

  const refGX = [
    ref.carFrontX - 20,
    ref.cowlX,
    ref.roofFrontX,
    ref.bPillarX,
    ref.rearDoorShutX,
    ref.roofRearX,
    ref.rearSillX,
    ref.rearBumperX + 20
  ];
  const tgtGX = [
    tgt.carFrontX - 20,
    tgt.cowlX,
    tgt.roofFrontX,
    tgt.bPillarX,
    tgt.rearDoorShutX,
    tgt.roofRearX,
    tgt.rearSillX,
    tgt.rearBumperX + 20
  ];

  const refYArch = [0, ref.wheelY + ref.wheelArchR, ref.beltY, ref.roofTopY, ref.roofTopY + 20];
  const tgtYArch = [0, tgt.wheelY + tgt.wheelArchR, tgt.beltY, tgt.roofTopY, tgt.roofTopY + 20];

  const refYRear = [0, ref.rockerY, ref.sillY + 3.6, ref.beltY, ref.roofTopY, ref.roofTopY + 20];
  const tgtYRear = [0, tgt.rockerY, tgt.sillY + 3.6, tgt.beltY, tgt.roofTopY, tgt.roofTopY + 20];

  const zScale = tgt.totalCarWidth / ref.totalCarWidth;

  for (let i = 0; i < posAttr.count; i++) {
    const lx = posAttr.getX(i);
    const ly = posAttr.getY(i);
    const lz = posAttr.getZ(i);

    // Canonical closed world coordinates
    const wx0 = isTailgateNode ? (lx + refPivX) : lx;
    const wy0 = isTailgateNode ? (ly + refPivY) : ly;
    const wz0 = lz;

    // 1. Smooth longitudinal X warp (preserving 1:1 circular wheel arches below beltY and exact roof/pillar stations above beltY)
    const uGreenhouse = Math.max(0, Math.min(1, (wy0 - ref.beltY) / Math.max(1, ref.roofRearY - ref.beltY)));
    const wxBelt = pwLinearMap(wx0, refLX, tgtLX);
    const wxRoof = pwLinearMap(wx0, refGX, tgtGX);
    const wx1 = (1 - uGreenhouse) * wxBelt + uGreenhouse * wxRoof;

    // 2. Smooth vertical Y warp (preserving 1:1 circular wheel arches & exact rear sill height)
    const uRear = Math.max(0, Math.min(1, (wx0 - (ref.rearWheelX + ref.wheelArchR)) / Math.max(1, ref.rearSillX - (ref.rearWheelX + ref.wheelArchR))));
    const wyArch = pwLinearMap(wy0, refYArch, tgtYArch);
    const wyRear = pwLinearMap(wy0, refYRear, tgtYRear);
    const wy1 = (1 - uRear) * wyArch + uRear * wyRear;

    // 3. Lateral Z scale
    const wz1 = wz0 * zScale;

    if (isTailgateNode) {
      posAttr.setXYZ(i, wx1 - tgtPivX, wy1 - tgtPivY, wz1);
    } else {
      posAttr.setXYZ(i, wx1, wy1, wz1);
    }
  }

  posAttr.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function update3DStudio(car, seatsFolded, fitResult) {
  if (!scene) return;

  // Reset active simulation when geometry updates to avoid orphan anim loops
  isIngressSimulating = false;
  if (btnSimulateIngress) btnSimulateIngress.classList.remove('playing');
  if (animBtnLabel) animBtnLabel.textContent = 'Watch It Load';

  // Remove and dispose old dynamic cargo & aperture overlay meshes
  if (cargoSimulationBaseGroup) {
    scene.remove(cargoSimulationBaseGroup);
    disposeHierarchy(cargoSimulationBaseGroup);
    cargoSimulationBaseGroup = null;
  }
  if (cargo3DMesh) {
    scene.remove(cargo3DMesh);
    disposeHierarchy(cargo3DMesh);
    cargo3DMesh = null;
  }
  if (apertureOverlayGroup) {
    scene.remove(apertureOverlayGroup);
    disposeHierarchy(apertureOverlayGroup);
    apertureOverlayGroup = null;
  }

  _lastStudioCallArgs = { car, seatsFolded, fitResult };
  ensureCarGlbLoaded(car.body_type);
  const hasGlbLoaded = Boolean(glbModelCache[car.body_type]);

  const isApertureColliding = Boolean(fitResult && fitResult.ingress && !fitResult.ingress.canEnter);
  const isIngressMode = activeAngleMode === 'ingress';
  const isPassReclined = Boolean(fitResult && fitResult.mode === 'passenger');
  const carCacheKey = `${car.id}__f:${seatsFolded}__p:${isPassReclined}__glb:${hasGlbLoaded}`;
  const rebuildCar = !car3DGroup || carCacheKey !== lastBuiltCarKey;

  if (rebuildCar) {
    if (car3DGroup) {
      scene.remove(car3DGroup);
      disposeHierarchy(car3DGroup);
      car3DGroup = null;
    }
    car3DGroup = new THREE.Group();
    hatchParcelShelfGroup = null;
    tailgateGasStruts = [];
    lastBuiltCarKey = carCacheKey;
  }

  const totalLength = car.overall_length;
  const totalCarWidth = car.overall_width;
  const cabinWidth = totalCarWidth * 0.84;
  const archW = car.wheel_arch_width;
  const roofH = car.roof_height;
  const apWidth = car.aperture_width;
  const apHeight = car.aperture_height;
  const bodyType = car.body_type;
  let currentFloorLen = seatsFolded ? car.floor_length_seats_folded : car.floor_length_seats_up;

  const isSUV = bodyType === 'suv';
  const isSaloon = bodyType === 'saloon';
  const isEstate = bodyType === 'estate';
  const isHatch = bodyType === 'hatchback';

  const halfW = totalCarWidth / 2;
  const getSweep = (z) => Math.pow(Math.abs(z) / halfW, 1.85) * 13.5;

  // 1:1 REAL-WORLD AUTOMOTIVE VERTICAL PROPORTIONS & RATIOS
  // Total vehicle height defines the absolute roof datum
  const groundY = 0;
  const roofTopY = car.overall_height;

  // Realistic Wheel & Tyre radius
  const wheelRadius = isSUV ? 34.5 : (isHatch ? 30.5 : 31.5);
  const wheelArchR = wheelRadius + (isSUV ? 5.0 : 4.0);
  const wheelY = wheelRadius;

  // Rocker panel sill height (ground clearance):
  // Clean athletic ground clearance ~15-18 cm that covers the lower axle hubs
  const rockerY = Math.max(14, Math.round(wheelRadius * (isSUV ? 0.52 : 0.48)));

  // Beltline (shoulder line / bottom of side glass):
  // Standard modern automotive golden ratio: beltline sits at ~60-63% of overall car height.
  // This provides substantial, athletic door metal (~70-80 cm) and sleek, aerodynamic greenhouse glass (~50-58 cm).
  const beltY = Math.round(roofTopY * (isSUV ? 0.63 : (isSaloon ? 0.60 : 0.61)));
  const noseTopY = beltY - (isSUV ? 8 : 13);
  const cowlY = beltY + 3;

  // Boot sill load lip (distance from ground to cargo floor):
  // Boot sill load lip (distance from ground to cargo floor):
  // Authentic modern automotive loading heights:
  // - Hatchbacks / Estates / Saloons: ~50-55 cm loading sill (convenient loading height, level with folded seats)
  // - SUVs: ~58-63 cm loading sill (accommodating elevated ground clearance)
  const sillY = isSUV
    ? Math.max(56, Math.round(beltY - 42))
    : (isEstate ? Math.max(48, Math.round(beltY - 38)) : Math.max(48, Math.round(beltY - 35)));
  const cabinFloorY = rockerY + 8;
  const seatCushionY = Math.round(beltY - 32); // Authentic ergonomic seat height (~56cm above ground)

  // FIXED VEHICLE DATUM: Rear bumper is at +X, front nose is at -X
  const rearBumperX = 70;
  const rearSillX = rearBumperX - (isEstate ? 10 : (isSaloon ? 8 : 10));
  const carFrontX = rearBumperX - totalLength;
  const carCenterX = (carFrontX + rearBumperX) / 2;

  // Keep Showroom Turntable Plinth, Ground Grid, and Side Lights dead-central under any car
  if (plinthGroup) plinthGroup.position.x = carCenterX;
  if (gridHelper) gridHelper.position.x = carCenterX;
  if (flankFill) flankFill.position.x = carCenterX;
  if (flankFillOpposite) flankFillOpposite.position.x = carCenterX;
  if (bootInteriorLight) {
    bootInteriorLight.position.set(rearSillX - 18, beltY - 2, 0);
    bootInteriorLight.intensity = isTailgateOpen ? 2.4 : 0.6;
  }

  // AUTHENTIC AUTOMOTIVE ARCHITECTURE: Realistic front overhangs & wheelbases
  // (Prevents the cartoonish long bonnet / anteater look!)
  let frontOverhangRatio = 0.50;
  if (isSaloon) frontOverhangRatio = 0.43;      // Longitudinal engine: short front overhang (~80cm)
  else if (isEstate) frontOverhangRatio = 0.42; // Long rear cargo overhang (~84cm front, ~112cm rear)
  else if (isSUV) frontOverhangRatio = 0.46;    // Balanced SUV proportions (~83cm front, ~95cm rear)
  else if (isHatch) frontOverhangRatio = 0.51;  // Transverse FWD hatchback (~84cm front, ~81cm rear)

  const frontOverhang = Math.round((totalLength - car.wheelbase) * frontOverhangRatio);
  const frontWheelX = carFrontX + frontOverhang;
  const rearWheelX = frontWheelX + car.wheelbase;

  // PROPER PRODUCTION AUTOMOTIVE PROPORTIONS:
  // Distance from front axle to cowl (windshield base):
  // Transverse engines (Hatchback/Estate/SUV) have athletic, compact bonnets (~48-54cm from axle).
  // Longitudinal engines (Saloon) have longer executive bonnets (~66-70cm from axle).
  const cowlOffset = isSaloon ? 68 : (isSUV ? 52 : (isEstate ? 54 : 50));
  const cowlX = frontWheelX + cowlOffset;

  // Modern windscreen rake (~36°-40° from horizontal):
  // Rakes back ~34 to 38 cm horizontally from cowl to roof header
  const windshieldRun = isSaloon ? 38 : (isSUV ? 34 : (isEstate ? 36 : 34));
  const roofFrontX = cowlX + windshieldRun;

  // SPECIFICATION-ANCHORED REAR SEATS, FRONT SEATS & CARGO BED ARCHITECTURE (1:1 with solver):
  // - Fixed boot floor behind rear seats is always car.floor_length_seats_up
  // - Rear seat hinge is at rearSillX - car.floor_length_seats_up
  // - Folded rear seatbacks span from rearHingeX forward to rearSillX - car.floor_length_seats_folded
  const fixedBootLen = car.floor_length_seats_up;
  const foldedTotalLen = car.floor_length_seats_folded;
  const rearHingeX = rearSillX - fixedBootLen;
  const cargoFoldedFrontX = rearSillX - foldedTotalLen;
  const trueFloorLen = seatsFolded ? foldedTotalLen : fixedBootLen;
  const cargoBedFrontX = rearSillX - trueFloorLen;
  currentFloorLen = trueFloorLen;

  const rearDoorShutX = rearWheelX - Math.max(12, wheelArchR * 0.35);
  // B-pillar splits the side greenhouse proportionally (~56% from cowl to rear door shut) so front & rear windows are balanced
  const bPillarX = Math.round(cowlX + (rearDoorShutX - cowlX) * 0.56);
  // Front seat backrest rear face (frontSeatsX + 25) aligns flush with the B-pillar so the entire front seat sits in the front window
  const frontSeatsX = bPillarX - 26;
  const frontSeatBackX = frontSeatsX + 25;

  let roofRearX, deckFrontX;
  if (isSaloon) {
    // Saloon (BMW 3 Series G20, Tesla Model 3, Audi A4 B9):
    // Authentic 3-box executive saloon proportions: sleek fastback C-pillar landing onto a 30cm horizontal rear boot deck
    roofRearX = rearWheelX + 4;
    deckFrontX = rearSillX - 30;
  } else if (isEstate) {
    // Estate: Long athletic roofline carrying luggage rails back to roofRearX
    roofRearX = rearSillX - 14;
    deckFrontX = rearSillX;
  } else if (isSUV) {
    // SUV: Athletic roofline with rear spoiler overhang
    roofRearX = rearSillX - 22;
    deckFrontX = rearSillX;
  } else {
    // Hatchback (Golf Mk8, Focus Mk4): Dynamic hot-hatch rear rake (~34-38cm forward of rear sill)
    const hatchRakeRun = Math.round((roofTopY - beltY) * Math.tan(THREE.MathUtils.degToRad(car.rake_angle_deg || 29.5)));
    roofRearX = (rearSillX - 6) - Math.max(30, Math.min(40, hatchRakeRun));
    deckFrontX = rearSillX;
  }
  const rearDoorEnd = rearDoorShutX;
  const cPillarX = isEstate ? rearDoorShutX : (isSaloon ? deckFrontX : roofRearX);
  const dPillarX = isEstate ? roofRearX : null;

  // MODERN GREENHOUSE ARCHITECTURE, TUMBLEHOME & ARMORED ROOF CAMBER
  const shoulderZ = (totalCarWidth / 2) - 2.5; // Beltline shoulder line
  const roofZ = Math.round((totalCarWidth / 2) * 0.71); // Inward-tumbled roof cantrail (~71% vehicle width)
  const roofWidth = roofZ * 2;
  const tumbleIn = shoulderZ - roofZ; // ~20-25 cm inward lean per side
  const tumbleAngle = Math.atan2(tumbleIn, roofTopY - beltY); // ~13.5° to 15.5° inward slant

  // Aerodynamic Arched Cantrail Profile (longitudinal roof camber):
  const roofFrontY = roofTopY - 2.2; // Windshield header drop
  const roofPeakX = bPillarX;        // Apex height over driver / B-pillar
  const roofPeakY = roofTopY;
  const roofRearY = isHatch
    ? roofTopY - 3.6  // Sporty tapering hatchback roofline
    : (isSaloon ? roofTopY - 4.8 // Fastback coupe saloon silhouette
    : (isSUV ? roofTopY - 2.4 : roofTopY - 1.6)); // SUV / Estate roof

  // Continuous longitudinal roof camber height profile along vehicle X:
  const getRoofY = (xVal) => {
    if (xVal <= roofPeakX) {
      const t = (xVal - roofFrontX) / Math.max(1, roofPeakX - roofFrontX);
      return roofFrontY + (roofPeakY - roofFrontY) * Math.sin(t * (Math.PI / 2));
    } else {
      const t = (xVal - roofPeakX) / Math.max(1, roofRearX - roofPeakX);
      return roofPeakY - (roofPeakY - roofRearY) * Math.pow(t, 1.25);
    }
  };

  // Geometry below is expensive (thousands of meshes); only rebuild when the car shape actually changes.
  if (rebuildCar) {
    // Materials: CAD Cutaway vs Showroom Paint
    const isGhost = xRayMode < 0.85;

    const bodyPaintMat = tagXRayMaterial(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(currentCarPaintColor), // Dynamic 3D showroom paint
      metalness: 0.58,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: isGhost,
      opacity: isGhost ? 0.60 : 1.0,
      depthWrite: true,
      side: THREE.DoubleSide
    }), 1.0, 0.60);
    bodyPaintMat.userData.isBodyPaint = true;

    const claddingMat = new THREE.MeshStandardMaterial({
      color: 0x090e17, // Matte charcoal protective SUV cladding
      roughness: 0.92,
      metalness: 0.08
    });

    const pillarMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
      color: 0x060910, // Piano black pillars
      roughness: 0.15,
      metalness: 0.7,
      transparent: isGhost,
      opacity: isGhost ? 0.85 : 1.0
    }), 1.0, 0.85);

    const glassMat = tagXRayMaterial(new THREE.MeshPhysicalMaterial({
      color: 0x071526, // Tinted automotive privacy glass
      roughness: 0.04,
      metalness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: isGhost ? 0.28 : 0.62,
      depthWrite: false
    }), 0.62, 0.28, true, true);

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.78,
      roughness: 0.18
    });

    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.8
    });

    const doorSeamMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
      color: 0x070c16, // Deep obsidian shadow seam / panel gap
      roughness: 0.95,
      metalness: 0.15,
      transparent: isGhost,
      opacity: isGhost ? 0.70 : 1.0
    }), 1.0, 0.70);

    const headlampMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0xf8fafc,
      emissiveIntensity: 0.85,
      roughness: 0.12
    });

    const headlampDrlMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.25,
      roughness: 0.06
    });

    const headlampLensMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.04,
      metalness: 0.05,
      transmission: 0.94,
      transparent: true,
      opacity: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false
    });

    const headlampBezelMat = new THREE.MeshStandardMaterial({
      color: 0x080d1a, // Gloss obsidian / smoked housing
      roughness: 0.25,
      metalness: 0.75
    });

    const headlampProjectorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe0f2fe,
      emissiveIntensity: 1.15,
      metalness: 0.85,
      roughness: 0.08
    });

    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.75,
      roughness: 0.20
    });

    const grilleMeshMat = new THREE.MeshStandardMaterial({
      color: 0x111827, // Dark honeycomb mesh texture
      roughness: 0.85,
      metalness: 0.25
    });

    const plateMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // Crisp white registration plate
      roughness: 0.45,
      metalness: 0.05
    });

    const euroBlueMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8, // EU / UK blue band
      roughness: 0.40
    });

    const taillampMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
      color: 0xdc2626, // Vibrant automotive ruby red
      emissive: 0x991b1b, // Glowing ruby LED signature
      emissiveIntensity: 0.85,
      roughness: 0.20,
      metalness: 0.20,
      transparent: isGhost,
      opacity: isGhost ? 0.85 : 1.0
    }), 1.0, 0.85);

    const taillampBezelMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Gloss dark obsidian / smoked housing
      roughness: 0.25,
      metalness: 0.60,
      transparent: isGhost,
      opacity: isGhost ? 0.85 : 1.0
    }), 1.0, 0.85);

    const taillampLensMat = tagXRayMaterial(new THREE.MeshPhysicalMaterial({
      color: 0x991b1b, // High-gloss crystalline ruby lens
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.55,
      transparent: true,
      opacity: isGhost ? 0.55 : 0.85,
      depthWrite: false
    }), 0.85, 0.55, true, true);

    const taillampClearMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, // Crisp silver-white crystalline reverse / indicator light
      roughness: 0.15,
      metalness: 0.85
    });

    // 1. FOUR WHEELS & WHEEL WELL LINERS
    const wheelWidth = 20;
    const wheelZOffset = (totalCarWidth / 2) - 12.5;
    const wheelPositions = [
      [frontWheelX, wheelY, wheelZOffset],
      [frontWheelX, wheelY, -wheelZOffset],
      [rearWheelX, wheelY, wheelZOffset],
      [rearWheelX, wheelY, -wheelZOffset]
    ];

    const wellLinerMat = new THREE.MeshStandardMaterial({
      color: 0x050811, // Deep acoustic matte black wheel well liner
      roughness: 0.96,
      metalness: 0.04,
      side: THREE.DoubleSide
    });

    wheelPositions.forEach(([wx, wy, wz]) => {
      const wheel = createWheel3D(wheelRadius, wheelWidth, isSUV);
      wheel.position.set(wx, wy, wz);
      if (wz < 0) wheel.rotation.y = Math.PI;
      car3DGroup.add(wheel);

      // Hollow wheel-house arch rim liner + recessed inner backing wall strictly clipped above rockerY + 1.5
      const sideSign = wz >= 0 ? 1 : -1;
      const bpShape = new THREE.Shape();
      const bpR = wheelArchR + 0.4;
      const bpStartAngle = Math.asin(Math.max(-0.2, Math.min(0.85, (rockerY + 1.5 - wy) / bpR)));
      bpShape.absarc(0, 0, bpR, bpStartAngle, Math.PI - bpStartAngle, false);
      bpShape.closePath();

      const innerWallGeo = new THREE.ShapeGeometry(bpShape, 24);
      const innerWall = new THREE.Mesh(innerWallGeo, wellLinerMat);
      innerWall.position.set(wx, wy, sideSign * (Math.abs(wz) - (wheelWidth / 2) + 1.2));
      car3DGroup.add(innerWall);

      const archBandShape = new THREE.Shape();
      const innerBandR = Math.max(10, wheelRadius - 1.2);
      const innerStartAngle = Math.asin(Math.max(-0.2, Math.min(0.85, (rockerY + 1.5 - wy) / innerBandR)));
      archBandShape.absarc(0, 0, bpR, bpStartAngle, Math.PI - bpStartAngle, false);
      archBandShape.absarc(0, 0, innerBandR, Math.PI - innerStartAngle, innerStartAngle, true);
      archBandShape.closePath();

      const wellDepth = wheelWidth + 3.5;
      const archWellGeo = new THREE.ExtrudeGeometry(archBandShape, { depth: wellDepth, bevelEnabled: false, curveSegments: 24 });
      const archWell = new THREE.Mesh(archWellGeo, wellLinerMat);
      const zWellStart = sideSign > 0 ? (halfW - 2.4 - wellDepth) : -(halfW - 2.4);
      archWell.position.set(wx, wy, zWellStart);
      car3DGroup.add(archWell);
    });

    // 2. FRONT FASCIA DATUMS FOR BRAND-SPECIFIC GRILLES & 3D PROJECTOR HEADLIGHTS
    const hoodFrontX = carFrontX;
    const grilleTopY = noseTopY - 5.0;
    const grilleBottomY = noseTopY - 18.5;
    const grilleH = grilleTopY - grilleBottomY;
    const grilleY = (grilleTopY + grilleBottomY) / 2;
    const grilleW = Math.min(62, Math.round(totalCarWidth * 0.35));
    const grilleX = hoodFrontX;
    const headlampW = Math.min(36.0, (halfW - 8.0) - (grilleW / 2 + 1.0));
    const headlampH = grilleH - 1.0;
    const headlampCenterZ = (grilleW / 2) + (headlampW / 2) + 1.0;

    // G. BRAND-SPECIFIC UPPER GRILLE ARCHITECTURE
    const brandStyle = (car.brand_style || car.id || '').toLowerCase();
    if (brandStyle === 'ford' || brandStyle.includes('ford')) {
      // Ford Focus (Mk4): Iconic trapezoidal hexagonal grille with chrome rim and Ford blue oval
      const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, grilleW), chromeMat);
      frameTop.position.set(grilleX - 0.5, grilleY + (grilleH / 2) - 0.6, 0);
      car3DGroup.add(frameTop);

      const frameBottom = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, grilleW * 0.82), chromeMat);
      frameBottom.position.set(grilleX - 0.5, grilleY - (grilleH / 2) + 0.6, 0);
      car3DGroup.add(frameBottom);

      [-1, 1].forEach(side => {
        const armGeo = new THREE.BoxGeometry(1.8, grilleH - 1.0, 1.4);
        const arm = new THREE.Mesh(armGeo, chromeMat);
        arm.position.set(grilleX - 0.5, grilleY, side * (grilleW * 0.45));
        arm.rotation.x = side * 0.12;
        car3DGroup.add(arm);
      });

      const meshGeo = new THREE.BoxGeometry(1.2, grilleH - 1.6, grilleW - 2.0);
      const mesh = new THREE.Mesh(meshGeo, grilleMeshMat);
      mesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(mesh);

      // 3 Horizontal Chrome Blades
      [-grilleH * 0.22, 0, grilleH * 0.22].forEach(by => {
        const bGeo = new THREE.BoxGeometry(1.8, 0.9, grilleW - 3.5);
        const b = new THREE.Mesh(bGeo, chromeMat);
        b.position.set(grilleX - 0.3, grilleY + by, 0);
        car3DGroup.add(b);
      });

      // Centered Ford Blue Oval Badge
      const ovalBorder = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.8, 24), chromeMat);
      ovalBorder.rotation.z = Math.PI / 2;
      ovalBorder.scale.set(1, 1, 1.65);
      ovalBorder.position.set(grilleX - 0.8, grilleY + (grilleH * 0.12), 0);
      car3DGroup.add(ovalBorder);

      const ovalMat = new THREE.MeshStandardMaterial({
        color: 0x003399,
        emissive: 0x001f5c,
        emissiveIntensity: 0.5,
        roughness: 0.2,
        metalness: 0.5
      });
      const ovalCenter = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.9, 24), ovalMat);
      ovalCenter.rotation.z = Math.PI / 2;
      ovalCenter.scale.set(1, 1, 1.65);
      ovalCenter.position.set(grilleX - 0.85, grilleY + (grilleH * 0.12), 0);
      car3DGroup.add(ovalCenter);

      const fordBar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.35, 4.0), chromeMat);
      fordBar.position.set(grilleX - 1.0, grilleY + (grilleH * 0.12), 0);
      car3DGroup.add(fordBar);

    } else if (brandStyle === 'tesla' || brandStyle.includes('tesla')) {
      // Tesla Model 3 Highland & Model Y: Ultra-aerodynamic shark nose with razor-thin LED matrix headlights
      const aeroCapGeo = createSmoothBoxGeo(2.2, grilleH, grilleW, 0.4, 1);
      const aeroCap = new THREE.Mesh(aeroCapGeo, bodyPaintMat);
      aeroCap.position.set(grilleX, grilleY, 0);
      car3DGroup.add(aeroCap);

      // Lower aerodynamic cooling slit & satin chin blade
      const coolSlitGeo = new THREE.BoxGeometry(2.4, 1.2, grilleW * 0.72);
      const coolSlit = new THREE.Mesh(coolSlitGeo, trimMat);
      coolSlit.position.set(grilleX - 0.2, grilleY - (grilleH * 0.36), 0);
      car3DGroup.add(coolSlit);

      // Chrome Tesla 'T' Minimalist Hood Emblem
      const tBadgeGeo = new THREE.BoxGeometry(0.6, 2.6, 2.8);
      const tBadge = new THREE.Mesh(tBadgeGeo, chromeMat);
      tBadge.position.set(grilleX - 0.8, grilleY + 1.2, 0);
      car3DGroup.add(tBadge);

    } else if (brandStyle === 'bmw' || brandStyle.includes('bmw')) {
      // BMW 3 Series (G20 LCI), Touring (G21) & i4: Modern One-Piece Double Kidney Grille with Cerium Satin Frame & Active Louvres
      [-1, 1].forEach(side => {
        const kCenterZ = side * 8.6;
        const kW = 14.0;
        // Cerium Satin Frame
        const kFrameGeo = createSmoothBoxGeo(1.8, grilleH, kW, 0.6, 1);
        const kFrame = new THREE.Mesh(kFrameGeo, chromeMat);
        kFrame.position.set(grilleX - 0.2, grilleY, kCenterZ);
        car3DGroup.add(kFrame);

        // Active gloss black louvres
        const kInnerGeo = new THREE.BoxGeometry(1.4, grilleH - 1.4, kW - 1.4);
        const kInner = new THREE.Mesh(kInnerGeo, pillarMat);
        kInner.position.set(grilleX + 0.2, grilleY, kCenterZ);
        car3DGroup.add(kInner);

        [-3.8, -1.2, 1.2, 3.8].forEach(sz => {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(1.7, grilleH - 1.8, 0.7), pillarMat);
          slat.position.set(grilleX - 0.1, grilleY, kCenterZ + sz);
          car3DGroup.add(slat);
        });
      });

      // Centered BMW Roundel Badge above kidneys on nose cap
      const bBadge = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 0.8, 24), chromeMat);
      bBadge.rotation.z = Math.PI / 2;
      bBadge.position.set(grilleX + 0.6, grilleY + (grilleH / 2) + 1.2, 0);
      car3DGroup.add(bBadge);

    } else if (brandStyle === 'audi' || brandStyle.includes('audi')) {
      // Audi A4 (B9.5): Flatter, wider Singleframe Hexagonal Honeycomb Grille with Titanium Surround
      const singleframeGeo = createSmoothBoxGeo(1.8, grilleH + 2.0, grilleW - 6, 0.6, 1);
      const singleframe = new THREE.Mesh(singleframeGeo, chromeMat);
      singleframe.position.set(grilleX - 0.2, grilleY - 1.0, 0);
      car3DGroup.add(singleframe);

      const singleMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, grilleH + 0.8, grilleW - 8), grilleMeshMat);
      singleMesh.position.set(grilleX + 0.1, grilleY - 1.0, 0);
      car3DGroup.add(singleMesh);

      // Audi Four Interlocking Rings
      [-3.0, -1.0, 1.0, 3.0].forEach(rx => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.25, 8, 16), chromeMat);
        ring.position.set(grilleX - 0.8, grilleY + 1.8, rx);
        ring.rotation.y = Math.PI / 2;
        car3DGroup.add(ring);
      });

    } else if (brandStyle === 'skoda' || brandStyle.includes('skoda') || brandStyle.includes('octavia')) {
      // Škoda Octavia (Mk4): Modern butterfly grille with vertical black slats & illuminated crystalline accents
      const skodaFrame = createSmoothBoxGeo(1.8, grilleH, grilleW, 0.5, 1);
      const skodaFrameMesh = new THREE.Mesh(skodaFrame, chromeMat);
      skodaFrameMesh.position.set(grilleX - 0.2, grilleY, 0);
      car3DGroup.add(skodaFrameMesh);

      const skodaMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, grilleH - 1.6, grilleW - 2), grilleMeshMat);
      skodaMesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(skodaMesh);

      // Chrome Škoda Winged Arrow Badge on bonnet leading edge
      const skBadge = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 0.8, 24), chromeMat);
      skBadge.rotation.z = Math.PI / 2;
      skBadge.position.set(grilleX - 0.8, grilleY + (grilleH / 2) + 1.2, 0);
      car3DGroup.add(skBadge);

    } else if (brandStyle === 'nissan' || brandStyle.includes('nissan') || brandStyle.includes('qashqai')) {
      // Nissan Qashqai (Mk3): Modern Bold V-Motion Grille Surround with Piano Black Honeycomb
      const nissanMesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, grilleH, grilleW), grilleMeshMat);
      nissanMesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(nissanMesh);

      [-1, 1].forEach(side => {
        const vArm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, grilleW * 0.35), chromeMat);
        vArm.position.set(grilleX - 0.4, grilleY - 1.0, side * (grilleW * 0.22));
        vArm.rotation.x = side * 0.45;
        car3DGroup.add(vArm);
      });

      const nBadge = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.8, 24), chromeMat);
      nBadge.rotation.z = Math.PI / 2;
      nBadge.position.set(grilleX - 0.8, grilleY, 0);
      car3DGroup.add(nBadge);

    } else if (brandStyle === 'vauxhall' || brandStyle.includes('vauxhall') || brandStyle.includes('corsa') || brandStyle.includes('astra')) {
      // Modern Vauxhall Vizor (Astra L / Corsa F): Signature high-gloss obsidian glass aerodynamic face
      const vizorFrame = createSmoothBoxGeo(1.8, grilleH, grilleW, 0.4, 1);
      const vizorFrameMesh = new THREE.Mesh(vizorFrame, chromeMat);
      vizorFrameMesh.position.set(grilleX - 0.1, grilleY, 0);
      car3DGroup.add(vizorFrameMesh);

      const vizorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.6, grilleH - 0.8, grilleW - 1.2), pillarMat);
      vizorGlass.position.set(grilleX, grilleY, 0);
      car3DGroup.add(vizorGlass);

      // Vizor Horizontal Illuminated Winglet Compass Blades
      [-1, 1].forEach(side => {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, grilleW * 0.36), headlampDrlMat);
        blade.position.set(grilleX - 0.35, grilleY + 0.2, side * (grilleW * 0.24));
        car3DGroup.add(blade);
      });

      // Minimalist Modern Chrome Griffin Roundel Emblem in Center
      const vBadge = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.8, 24), chromeMat);
      vBadge.rotation.z = Math.PI / 2;
      vBadge.position.set(grilleX - 0.8, grilleY + 0.2, 0);
      car3DGroup.add(vBadge);

    } else if (brandStyle === 'honda' || brandStyle.includes('honda') || brandStyle.includes('civic')) {
      // Honda Civic (Mk11, 2022+): Modern horizontal honeycomb upper grille with gloss black brow & chrome H
      const hFrame = createSmoothBoxGeo(1.8, grilleH, grilleW, 0.4, 1);
      const hFrameMesh = new THREE.Mesh(hFrame, pillarMat);
      hFrameMesh.position.set(grilleX, grilleY, 0);
      car3DGroup.add(hFrameMesh);

      const hMesh = new THREE.Mesh(new THREE.BoxGeometry(1.3, grilleH - 1.2, grilleW - 2.0), grilleMeshMat);
      hMesh.position.set(grilleX + 0.2, grilleY, 0);
      car3DGroup.add(hMesh);

      const hBadgeGeo = new THREE.BoxGeometry(0.7, 3.2, 3.6);
      const hBadge = new THREE.Mesh(hBadgeGeo, chromeMat);
      hBadge.position.set(grilleX - 0.7, grilleY + 0.3, 0);
      car3DGroup.add(hBadge);

    } else if (brandStyle === 'volvo' || brandStyle.includes('volvo')) {
      // Volvo XC40: Concave Satin Silver Grille Surround with Iconic Diagonal Slash Bar & Iron Mark
      const volvoFrame = new THREE.Mesh(new THREE.BoxGeometry(1.8, grilleH, grilleW), chromeMat);
      volvoFrame.position.set(grilleX - 0.2, grilleY, 0);
      car3DGroup.add(volvoFrame);

      const volvoMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, grilleH - 1.6, grilleW - 2.5), grilleMeshMat);
      volvoMesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(volvoMesh);

      // Vertical black/chrome waterfall slats
      [-grilleW * 0.35, -grilleW * 0.2, -grilleW * 0.08, grilleW * 0.08, grilleW * 0.2, grilleW * 0.35].forEach(sz => {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(1.6, grilleH - 2.0, 0.6), chromeMat);
        slat.position.set(grilleX - 0.3, grilleY, sz);
        car3DGroup.add(slat);
      });

      // Signature Diagonal Sash crossing from top-left to bottom-right
      const slashBar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, grilleW * 0.72), chromeMat);
      slashBar.position.set(grilleX - 0.5, grilleY, 0);
      slashBar.rotation.x = 0.52; // ~30 degree diagonal slash across grille
      car3DGroup.add(slashBar);

      // Volvo Iron Mark Roundel Badge in center of diagonal sash
      const ironMark = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.9, 24), chromeMat);
      ironMark.rotation.z = Math.PI / 2;
      ironMark.position.set(grilleX - 0.8, grilleY, 0);
      car3DGroup.add(ironMark);

    } else if (brandStyle === 'kia' || brandStyle.includes('kia')) {
      // Kia Sportage (Mk5): Bold 'Digital Tiger Face' with Gloss Black Honeycomb & Wing Accents
      const tigerMesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, grilleH, grilleW), grilleMeshMat);
      tigerMesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(tigerMesh);

      // Upper and lower pinched Tiger Nose contour brackets
      [-1, 1].forEach(side => {
        const pinchedLip = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, grilleW * 0.38), trimMat);
        pinchedLip.position.set(grilleX - 0.3, grilleY + side * (grilleH / 2 - 0.5), 0);
        car3DGroup.add(pinchedLip);
      });

      // Modern Brushed KIA Wordmark Emblem on Front Bonnet Leading Edge
      const kiaBadge = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.2, 7.5), chromeMat);
      kiaBadge.position.set(grilleX - 0.8, grilleY + (grilleH / 2) + 1.6, 0);
      car3DGroup.add(kiaBadge);

    } else if (brandStyle === 'hyundai-ioniq' || brandStyle === 'hyundai' || brandStyle.includes('hyundai') || brandStyle.includes('tucson') || brandStyle.includes('ioniq')) {
      if (brandStyle === 'hyundai-ioniq' || brandStyle.includes('ioniq')) {
        // Hyundai Ioniq 5: Parametric Pixel V-Shape Front LED Horizon Bar & Gloss Obsidian Visor
        const ioniqBandGeo = createSmoothBoxGeo(1.8, grilleH * 0.75, grilleW, 0.4, 1);
        const ioniqBand = new THREE.Mesh(ioniqBandGeo, pillarMat);
        ioniqBand.position.set(grilleX, grilleY, 0);
        car3DGroup.add(ioniqBand);

        // Parametric Pixel illuminated light guide
        const pixelBarGeo = new THREE.BoxGeometry(2.0, 0.8, grilleW - 3);
        const pixelBar = new THREE.Mesh(pixelBarGeo, headlampDrlMat);
        pixelBar.position.set(grilleX - 0.35, grilleY, 0);
        car3DGroup.add(pixelBar);

        const hyOval = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.8, 24), chromeMat);
        hyOval.rotation.z = Math.PI / 2;
        hyOval.position.set(grilleX - 0.7, grilleY + (grilleH / 2) + 0.8, 0);
        car3DGroup.add(hyOval);
      } else {
        // Hyundai Tucson (Mk4): Parametric Jewel Geometric Faceted Grille with Winged Contours
        const hyundaiMesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, grilleH, grilleW), grilleMeshMat);
        hyundaiMesh.position.set(grilleX + 0.1, grilleY, 0);
        car3DGroup.add(hyundaiMesh);

        // Parametric Facet Wings (signature Tucson geometric jewel modules that illuminate)
        [-grilleW * 0.38, -grilleW * 0.22, grilleW * 0.22, grilleW * 0.38].forEach((fz, idx) => {
          const facet = new THREE.Mesh(new THREE.BoxGeometry(1.8, grilleH * 0.45, grilleW * 0.12), headlampDrlMat);
          facet.position.set(grilleX - 0.4, grilleY + (idx % 2 === 0 ? 1.5 : -1.5), fz);
          facet.rotation.z = 0.08;
          car3DGroup.add(facet);
        });

        // Hyundai Slanted 'H' Oval Badge in center
        const hyOval = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.8, 24), chromeMat);
        hyOval.rotation.z = Math.PI / 2;
        hyOval.rotation.y = 0.18; // Slanted italicized oval
        hyOval.scale.set(1, 1, 1.4);
        hyOval.position.set(grilleX - 0.8, grilleY + 0.5, 0);
        car3DGroup.add(hyOval);
      }

    } else if (brandStyle === 'mercedes' || brandStyle.includes('mercedes')) {
      // Mercedes-Benz C-Class Estate: Star-Pattern Radiator Grille with Central Chrome Louvre & Star
      const mbFrame = new THREE.Mesh(new THREE.BoxGeometry(1.8, grilleH, grilleW), chromeMat);
      mbFrame.position.set(grilleX - 0.2, grilleY, 0);
      car3DGroup.add(mbFrame);

      const mbMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, grilleH - 1.6, grilleW - 2.5), grilleMeshMat);
      mbMesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(mbMesh);

      // Dominant Single Horizontal Chrome Louvre Slat
      const louvre = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.2, grilleW - 3.5), chromeMat);
      louvre.position.set(grilleX - 0.4, grilleY, 0);
      car3DGroup.add(louvre);

      // Iconic Mercedes Three-Pointed Star Roundel
      const starRing = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 0.8, 24), chromeMat);
      starRing.rotation.z = Math.PI / 2;
      starRing.position.set(grilleX - 0.8, grilleY, 0);
      car3DGroup.add(starRing);

      // Star Tri-star inner blades
      [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].forEach(angle => {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.4, 0.45), chromeMat);
        blade.position.set(grilleX - 0.9, grilleY + Math.cos(angle) * 1.1, Math.sin(angle) * 1.1);
        blade.rotation.x = -angle;
        car3DGroup.add(blade);
      });

    } else if (brandStyle === 'toyota' || brandStyle.includes('toyota')) {
      // Toyota Yaris (Mk4): Aggressive Trapezoidal Front Grille with Centered Triple-Oval Badge
      const tyFrame = new THREE.Mesh(new THREE.BoxGeometry(1.8, grilleH, grilleW), trimMat);
      tyFrame.position.set(grilleX - 0.2, grilleY, 0);
      car3DGroup.add(tyFrame);

      const tyMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, grilleH - 1.4, grilleW - 2), grilleMeshMat);
      tyMesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(tyMesh);

      // Toyota Triple-Oval Chrome Emblem on Upper Nose Beak
      const tyBadgeOuter = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.8, 24), chromeMat);
      tyBadgeOuter.rotation.z = Math.PI / 2;
      tyBadgeOuter.scale.set(1, 1, 1.5);
      tyBadgeOuter.position.set(grilleX - 0.8, grilleY + (grilleH / 2) + 0.8, 0);
      car3DGroup.add(tyBadgeOuter);

    } else if (brandStyle === 'mini' || brandStyle.includes('mini')) {
      // Mini Cooper: Iconic Hexagonal Chrome Frame with Horizontal Radiator Slats & Winged Badge
      const miniFrame = new THREE.Mesh(new THREE.BoxGeometry(1.8, grilleH, grilleW), chromeMat);
      miniFrame.position.set(grilleX - 0.2, grilleY, 0);
      car3DGroup.add(miniFrame);

      const miniMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, grilleH - 1.6, grilleW - 2), pillarMat);
      miniMesh.position.set(grilleX + 0.1, grilleY, 0);
      car3DGroup.add(miniMesh);

      // Horizontal Chrome Slats across hexagonal aperture
      [-grilleH * 0.22, 0, grilleH * 0.22].forEach(sy => {
        const mSlat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, grilleW - 4.0), chromeMat);
        mSlat.position.set(grilleX - 0.3, grilleY + sy, 0);
        car3DGroup.add(mSlat);
      });

      // Mini Winged Badge on Bonnet Lip
      const miniBadgeCenter = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.8, 20), chromeMat);
      miniBadgeCenter.rotation.z = Math.PI / 2;
      miniBadgeCenter.position.set(grilleX - 0.8, grilleY + (grilleH / 2) + 1.4, 0);
      car3DGroup.add(miniBadgeCenter);

      [-1, 1].forEach(side => {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 3.2), chromeMat);
        wing.position.set(grilleX - 0.8, grilleY + (grilleH / 2) + 1.4, side * 3.0);
        car3DGroup.add(wing);
      });

    } else {
      // VW Golf Mk8, Tiguan Mk3 & ID.3: Sleek horizontal gloss black strip with full-width illuminated LED lightbar
      const grilleStripGeo = createSmoothBoxGeo(1.8, 3.4, grilleW, 0.4, 1);
      const grilleStrip = new THREE.Mesh(grilleStripGeo, pillarMat);
      grilleStrip.position.set(grilleX, grilleY, 0);
      car3DGroup.add(grilleStrip);

      const ledStripGeo = new THREE.BoxGeometry(2.0, 0.9, grilleW - 2);
      const ledStrip = new THREE.Mesh(ledStripGeo, headlampDrlMat);
      ledStrip.position.set(grilleX - 0.4, grilleY + 0.9, 0);
      car3DGroup.add(ledStrip);

      // Modern Minimalist Flat Chrome VW Roundel
      const badgeGeo = new THREE.CylinderGeometry(2.8, 2.8, 0.8, 24);
      const badge = new THREE.Mesh(badgeGeo, chromeMat);
      badge.rotation.z = Math.PI / 2;
      badge.position.set(grilleX - 0.8, grilleY, 0);
      car3DGroup.add(badge);
    }

    // H. HIGH-TECH JEWEL LED HEADLIGHT CLUSTERS
    [-1, 1].forEach(side => {
      const headGroup = new THREE.Group();
      const headlampSweep = getSweep(headlampCenterZ);
      const headlampX = hoodFrontX + headlampSweep;
      const sweepInner = getSweep(headlampCenterZ - headlampW / 2);
      const sweepOuter = getSweep(headlampCenterZ + headlampW / 2);
      const headAngle = Math.atan2(sweepOuter - sweepInner, headlampW);

      headGroup.position.set(headlampX, grilleY, side * headlampCenterZ);
      headGroup.rotation.y = side * headAngle; // Swept back naturally matching bumper parabola

      // Dark Smoked Housing Tub (frames the jewel LED optics cleanly)
      const backWallGeo = createSmoothBoxGeo(2.2, headlampH - 0.2, headlampW - 0.2, 0.3, 1);
      const backWall = new THREE.Mesh(backWallGeo, headlampBezelMat);
      backWall.position.set(-0.6, 0, 0);
      headGroup.add(backWall);

      // Lower Chrome/Satin Eyelid Trim Strip under Headlamp
      const eyelidGeo = new THREE.BoxGeometry(1.8, 0.45, headlampW);
      const eyelid = new THREE.Mesh(eyelidGeo, chromeMat);
      eyelid.position.set(-1.3, -(headlampH / 2) + 0.2, 0);
      headGroup.add(eyelid);

      // Glowing LED Daytime Running Light (DRL) Signature Guide
      // Continuous top brow strip
      const drlTopGeo = new THREE.BoxGeometry(1.0, 0.85, headlampW - 1.0);
      const drlTop = new THREE.Mesh(drlTopGeo, headlampDrlMat);
      drlTop.position.set(-1.8, (headlampH / 2) - 0.75, 0);
      headGroup.add(drlTop);

      // Outer vertical return blade (forming signature L-shape / hockey stick)
      const drlSideGeo = new THREE.BoxGeometry(1.0, headlampH * 0.62, 0.85);
      const drlSide = new THREE.Mesh(drlSideGeo, headlampDrlMat);
      drlSide.position.set(-1.8, -0.4, side * ((headlampW / 2) - 0.9));
      headGroup.add(drlSide);

      // Dual Jewelled LED Projector Eyes
      // Outer Low Beam Projector
      const projOuterRing = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1.0, 24), chromeMat);
      projOuterRing.rotation.z = Math.PI / 2;
      projOuterRing.position.set(-1.6, -0.4, side * (headlampW * 0.22));
      headGroup.add(projOuterRing);

      const projOuter = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 1.3, 24), headlampProjectorMat);
      projOuter.rotation.z = Math.PI / 2;
      projOuter.position.set(-1.85, -0.4, side * (headlampW * 0.22));
      headGroup.add(projOuter);

      // Inner High Beam Matrix Projector
      const projInnerRing = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 1.0, 20), chromeMat);
      projInnerRing.rotation.z = Math.PI / 2;
      projInnerRing.position.set(-1.6, -0.4, -side * (headlampW * 0.22));
      headGroup.add(projInnerRing);

      const projInner = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 1.3, 20), headlampProjectorMat);
      projInner.rotation.z = Math.PI / 2;
      projInner.position.set(-1.85, -0.4, -side * (headlampW * 0.22));
      headGroup.add(projInner);

      // Amber Crystal Turn Indicator Accent
      const amberGeo = new THREE.BoxGeometry(1.2, 1.5, 2.8);
      const amber = new THREE.Mesh(amberGeo, amberMat);
      amber.position.set(-1.75, -(headlampH / 2) + 1.4, side * ((headlampW / 2) - 2.0));
      headGroup.add(amber);

      // High-Gloss Transparent Polycarbonate Outer Lens
      const lensGeo = createSmoothBoxGeo(0.6, headlampH, headlampW, 0.2, 1);
      const lens = new THREE.Mesh(lensGeo, headlampLensMat);
      lens.position.set(-2.4, 0, 0);
      headGroup.add(lens);

      car3DGroup.add(headGroup);
    });

    // 5. WATER-TIGHT 3D GLB EXTERIOR BODY SHELL & HINGED TAILGATE (Option 1 Hybrid Architecture)
    const saloonLidW = Math.min(totalCarWidth - 44, Math.max(apWidth + 14, 108));
    const hatchWidth = (shoulderZ * 2) - 2;
    const halfTailgateW = isSaloon ? (saloonLidW / 2) : (hatchWidth / 2);
    const openAngle = getOpenTailgateAngle(bodyType);

    tailgatePivot = new THREE.Group();
    if (isSaloon) {
      tailgatePivot.position.set(deckFrontX, beltY, 0);
    } else {
      tailgatePivot.position.set(roofRearX, roofRearY, 0);
    }

    const glbEntry = glbModelCache[bodyType];
    if (glbEntry && glbEntry.scene) {
      const targetDims = {
        bodyType,
        totalLength,
        totalCarWidth,
        halfW,
        shoulderZ,
        roofZ,
        apWidth,
        wheelRadius,
        wheelArchR,
        wheelY,
        rockerY,
        sillY,
        beltY,
        noseTopY,
        cowlY,
        roofTopY,
        roofFrontY,
        roofPeakX,
        roofPeakY,
        roofRearY,
        carFrontX,
        frontWheelX,
        cowlX,
        roofFrontX,
        bPillarX,
        rearDoorShutX,
        rearWheelX,
        roofRearX,
        deckFrontX,
        rearSillX,
        rearBumperX
      };

      const matMap = {
        BodyPaint: bodyPaintMat,
        Glass: glassMat,
        PillarBlack: pillarMat,
        DarkTrim: trimMat,
        Cladding: claddingMat,
        Chrome: chromeMat,
        GrilleMesh: grilleMeshMat,
        HeadlampBezel: headlampBezelMat,
        HeadlampDRL: headlampDrlMat,
        TaillampBezel: taillampBezelMat,
        TaillampRuby: taillampMat,
        ReflectorRed: taillampMat,
        FrontPlate: plateMat,
        RearPlate: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
      };

      const buildNodeMeshes = (srcNode, destGroup, isTailgateNode) => {
        if (!srcNode) return;
        srcNode.traverse((child) => {
          if (child.isMesh && child.geometry) {
            const matName = (child.material && child.material.name) || 'BodyPaint';
            const mappedMat = matMap[matName] || bodyPaintMat;
            const morphedGeo = morphGlbGeometryToCar(child.geometry, glbEntry.refDims, targetDims, isTailgateNode);
            const mesh = new THREE.Mesh(morphedGeo, mappedMat);
            if (matName === 'BodyPaint') {
              addCadEdges(mesh, 0x38bdf8, 42);
            }
            destGroup.add(mesh);
          }
        });
      };

      const bodyNode = glbEntry.scene.getObjectByName('BodyShell');
      const tailNode = glbEntry.scene.getObjectByName('Tailgate');
      buildNodeMeshes(bodyNode, car3DGroup, false);
      buildNodeMeshes(tailNode, tailgatePivot, true);
    }

    // 5b. 1:1 SCULPTED AERODYNAMIC WING MIRROR ASSEMBLIES (Door Pedestal + Painted Aero Shell + LED Repeater + Mirror Glass)
    [-1, 1].forEach(side => {
      const mirrorX = cowlX + 8.5;
      const baseGasketGeo = createSmoothBoxGeo(9.5, 4.2, 2.8, 0.7, 2);
      const baseGasket = new THREE.Mesh(baseGasketGeo, trimMat);
      baseGasket.position.set(mirrorX, beltY + 0.6, side * (shoulderZ - 0.3));
      car3DGroup.add(baseGasket);

      const stalkGeo = createSmoothBoxGeo(5.6, 3.0, 9.2, 0.8, 2);
      const stalkMesh = new THREE.Mesh(stalkGeo, trimMat);
      stalkMesh.position.set(mirrorX + 0.8, beltY + 2.5, side * (shoulderZ + 3.2));
      stalkMesh.rotation.x = -side * 0.44;
      stalkMesh.rotation.y = side * -0.18;
      car3DGroup.add(stalkMesh);

      const mirrorHeadGroup = new THREE.Group();
      mirrorHeadGroup.position.set(mirrorX + 2.2, beltY + 5.8, side * (shoulderZ + 11.2));
      mirrorHeadGroup.rotation.y = side * -0.26;
      mirrorHeadGroup.rotation.x = -side * 0.05;

      // Sculpted body-colored aerodynamic outer shell (10.5cm deep x 11.2cm tall x 16.5cm wide)
      const capGeo = createSmoothBoxGeo(10.5, 11.2, 16.5, 2.6, 3);
      const capMesh = new THREE.Mesh(capGeo, bodyPaintMat);
      addCadEdges(capMesh, 0x38bdf8, 42);
      mirrorHeadGroup.add(capMesh);

      // Gloss black lower aerodynamic under-cap molding
      const lowerCapGeo = createSmoothBoxGeo(9.6, 3.0, 15.6, 1.0, 2);
      const lowerCapMesh = new THREE.Mesh(lowerCapGeo, pillarMat);
      lowerCapMesh.position.set(0.3, -4.2, 0);
      mirrorHeadGroup.add(lowerCapMesh);

      // Integrated LED turn-signal repeater strip across outer leading edge
      const ledStripGeo = new THREE.BoxGeometry(1.4, 1.1, 11.8);
      const ledStripMesh = new THREE.Mesh(ledStripGeo, amberMat);
      ledStripMesh.position.set(-4.8, -0.3, side * 1.5);
      mirrorHeadGroup.add(ledStripMesh);

      // Rear-facing dark bezel surround
      const bezelGeo = createSmoothBoxGeo(2.4, 10.2, 15.2, 1.4, 2);
      const bezelMesh = new THREE.Mesh(bezelGeo, trimMat);
      bezelMesh.position.set(4.4, 0, 0);
      mirrorHeadGroup.add(bezelMesh);

      // Recessed reflective mirror glass facing driver (+X)
      const mirrorGlassGeo = createSmoothBoxGeo(1.0, 8.6, 13.6, 0.8, 2);
      const mirrorGlassMesh = new THREE.Mesh(mirrorGlassGeo, chromeMat);
      mirrorGlassMesh.position.set(5.25, 0, 0);
      mirrorHeadGroup.add(mirrorGlassMesh);

      car3DGroup.add(mirrorHeadGroup);
    });

    targetTailgateAngle = isTailgateOpen ? openAngle : 0;
    if (rebuildCar) {
      currentTailgateAngle = targetTailgateAngle;
    }
    tailgatePivot.rotation.z = currentTailgateAngle;
    car3DGroup.add(tailgatePivot);

    // Twin Hydraulic Tailgate Gas Struts connecting body pillar frame to open tailgate with 3D ball-stud brackets
    const strutCylMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.7 });
    const strutRodMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.15, metalness: 0.95 });
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.8 });
    if (isSaloon) {
      const saloonWallZ = (archW / 2) + 12.0 + 1.5;
      [-1, 1].forEach(side => {
        const zStrut = side * Math.min((saloonLidW / 2) - 1.5, saloonWallZ);
        const bodyMount = new THREE.Vector3(deckFrontX + 8.0, beltY - 0.6, zStrut);
        const localTailMount = new THREE.Vector3(Math.abs(rearSillX - deckFrontX) * 0.45, -1.0, zStrut);

        const bodyBracket = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 3.2), bracketMat);
        bodyBracket.position.set(bodyMount.x, bodyMount.y - 0.4, bodyMount.z + side * 0.8);
        car3DGroup.add(bodyBracket);

        const tailBracket = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 2.6), bracketMat);
        tailBracket.position.set(localTailMount.x, localTailMount.y + 0.5, localTailMount.z);
        tailgatePivot.add(tailBracket);

        const strutGroup = new THREE.Group();
        const cylGeo = new THREE.CylinderGeometry(0.65, 0.65, 1, 12);
        cylGeo.translate(0, 0.5, 0);
        const cylMesh = new THREE.Mesh(cylGeo, strutCylMat);
        const rodGeo = new THREE.CylinderGeometry(0.36, 0.36, 1, 12);
        rodGeo.translate(0, 0.5, 0);
        const rodMesh = new THREE.Mesh(rodGeo, strutRodMat);
        const botBallMesh = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 10), bracketMat);
        const topBallMesh = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 10), bracketMat);
        strutGroup.add(cylMesh);
        strutGroup.add(rodMesh);
        strutGroup.add(botBallMesh);
        strutGroup.add(topBallMesh);
        car3DGroup.add(strutGroup);
        tailgateGasStruts.push({ strutGroup, cylMesh, rodMesh, topBallMesh, bodyMount, localTailMount, pivotPos: new THREE.Vector3(deckFrontX, beltY, 0) });
      });
    } else {
      const uBody = 0.44;
      const uTail = 0.52;
      const zOuterBody = shoulderZ - (shoulderZ - roofZ) * Math.pow(uBody, 0.88);
      const zOuterTail = shoulderZ - (shoulderZ - roofZ) * Math.pow(uTail, 0.88);
      [-1, 1].forEach(side => {
        const bodyMount = new THREE.Vector3(
          rearSillX + (roofRearX - rearSillX) * uBody - 4.2,
          beltY + (roofRearY - beltY) * uBody,
          side * (zOuterBody - 1.2)
        );
        const localTailMount = new THREE.Vector3(
          (rearSillX - roofRearX) * (1 - uTail) - 1.5,
          (beltY - roofRearY) * (1 - uTail) - 0.6,
          side * (zOuterTail - 2.2)
        );

        // 3D Pillar Ball-Stud Mounting Bracket anchored flush into inner face of C/D-pillar
        const bodyBracket = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.4, 1.8), bracketMat);
        bodyBracket.position.set(bodyMount.x, bodyMount.y, side * (zOuterBody - 0.9));
        car3DGroup.add(bodyBracket);

        // 3D Tailgate Ball-Stud Mounting Bracket anchored into underside of open tailgate side frame
        const tailBracket = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.8, 2.6), bracketMat);
        tailBracket.position.set(localTailMount.x, localTailMount.y + 0.5, localTailMount.z);
        tailgatePivot.add(tailBracket);

        const strutGroup = new THREE.Group();
        const cylGeo = new THREE.CylinderGeometry(0.70, 0.70, 1, 12);
        cylGeo.translate(0, 0.5, 0);
        const cylMesh = new THREE.Mesh(cylGeo, strutCylMat);
        const rodGeo = new THREE.CylinderGeometry(0.40, 0.40, 1, 12);
        rodGeo.translate(0, 0.5, 0);
        const rodMesh = new THREE.Mesh(rodGeo, strutRodMat);
        const botBallMesh = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 10), bracketMat);
        const topBallMesh = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 10), bracketMat);
        strutGroup.add(cylMesh);
        strutGroup.add(rodMesh);
        strutGroup.add(botBallMesh);
        strutGroup.add(topBallMesh);
        car3DGroup.add(strutGroup);
        tailgateGasStruts.push({ strutGroup, cylMesh, rodMesh, topBallMesh, bodyMount, localTailMount, pivotPos: new THREE.Vector3(roofRearX, roofRearY, 0) });
      });
    }
    updateTailgateGasStruts();

    const bumperTopY = sillY + 3.6;
    const bumperBotY = rockerY + 1.2;
    const getRearBumperSurface = (zCoord, yCoord) => {
      const tr = Math.max(0, Math.min(1, (bumperTopY - yCoord) / Math.max(1, bumperTopY - bumperBotY)));
      const bulge = Math.sin(tr * Math.PI) * 2.2;
      const tc = zCoord / (halfW - 0.8);
      const rearSweep = Math.pow(Math.abs(tc), 2.0) * 11.8;
      const dXdZ = -Math.sign(tc) * 2.0 * Math.abs(tc) * (11.8 / (halfW - 0.8));
      const yawAngle = Math.atan(dXdZ);
      return { x: (rearBumperX + bulge) - rearSweep, yawAngle };
    };

    // Contemporary Integrated Trapezoidal Chrome Exhaust Bezels (Flush with lower rear diffuser sweep)
    const isElectric = brandStyle === 'tesla' || brandStyle === 'hyundai-ioniq' ||
      (car.aliases && car.aliases.some(a => /^(ev|electric)$/i.test(a))) ||
      car.id.includes('tesla') || car.id.includes('id3') || car.id.includes('ioniq') || car.id.includes('i4');
    if (!isElectric) {
      [-1, 1].forEach(side => {
        const exZ = side * 28;
        const exY = rockerY + 3.2;
        const surf = getRearBumperSurface(exZ, exY);
        const exhaustGeo = createSmoothBoxGeo(3.6, 2.4, 9.0, 0.4, 1);
        const exhaust = new THREE.Mesh(exhaustGeo, chromeMat);
        exhaust.position.set(surf.x - 0.8, exY, exZ);
        exhaust.rotation.y = surf.yawAngle;
        car3DGroup.add(exhaust);

        const innerPipeGeo = new THREE.BoxGeometry(3.8, 1.6, 7.5);
        const innerPipe = new THREE.Mesh(innerPipeGeo, trimMat);
        innerPipe.position.set(surf.x - 0.7, exY, exZ);
        innerPipe.rotation.y = surf.yawAngle;
        car3DGroup.add(innerPipe);
      });
    }

    // 12. INTERIOR CARGO BAY, COCKPIT & SEATING ARCHITECTURE
    // Cargo Floor Carpet (Smooth plush anthracite automotive lining)
    const bootFloorGeo = new THREE.BoxGeometry(fixedBootLen, 2.5, archW);
    const bootFloorMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
      color: 0x141f30,
      roughness: 0.88,
      metalness: 0.08,
      transparent: isGhost,
      opacity: isGhost ? 0.70 : 1.0
    }), 1.0, 0.70);
    const bootFloorMesh = new THREE.Mesh(bootFloorGeo, bootFloorMat);
    bootFloorMesh.position.set(rearSillX - (fixedBootLen / 2), sillY + 1.25, 0);
    car3DGroup.add(bootFloorMesh);

    // Stainless steel scuff plate at rear sill threshold
    const scuffGeo = new THREE.BoxGeometry(6, 1.5, apWidth - 6);
    const scuffPlate = new THREE.Mesh(scuffGeo, chromeMat);
    scuffPlate.position.set(rearSillX - 3, sillY + 2.0, 0);
    car3DGroup.add(scuffPlate);

    // Interior Rounded Wheel Arch Tubs (framing the cargo bay strictly inside the boot)
    // Strictly bounded inside archW/2 (e.g. 50cm) and archW/2 + 12cm (62cm)
    // GUARANTEED >12cm clear distance from the inner tyre face (at 74-88cm)!
    const innerArchZ = archW / 2;
    const tubThickness = 12.0;
    const tubHeight = Math.max(9, Math.min(13, Math.round((wheelY + wheelArchR) - (sillY + 1.25))));
    const tubLen = Math.max(34, Math.round(wheelArchR * 1.15));

    const leftTub = createRoundedWheelArchTub(tubLen, tubHeight, tubThickness, isGhost);
    leftTub.position.set(rearWheelX, sillY + 1.25, innerArchZ);

    const rightTub = createRoundedWheelArchTub(tubLen, tubHeight, tubThickness, isGhost);
    rightTub.position.set(rearWheelX, sillY + 1.25, -innerArchZ - tubThickness);

    car3DGroup.add(leftTub);
    car3DGroup.add(rightTub);

    // Interior Boot Trim Carpet Side Liners & Floor Trays (Seamlessly seals cargo compartment)
    const sideLinerMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
      color: 0x121b2b,
      roughness: 0.90,
      transparent: isGhost,
      opacity: isGhost ? 0.65 : 1.0
    }), 1.0, 0.65);

    [-1, 1].forEach(side => {
      const wallInnerAbsZ = innerArchZ + tubThickness;
      const carpetWallZ = side * wallInnerAbsZ;
      const bootSideFrontX = Math.min(rearSillX - car.floor_length_seats_up - 6, rearWheelX - (tubLen / 2) - 4);
      const archFrontX = rearWheelX - (tubLen / 2);
      const archRearX = rearWheelX + (tubLen / 2);

      // 1. Rear Boot Floor Side Tray (behind wheel arches from archRearX to rearSillX)
      const trayLen = Math.max(4, rearSillX - archRearX);
      const trayWidth = tubThickness;
      const trayCenterZ = side * (innerArchZ + (trayWidth / 2));
      const trayGeo = new THREE.BoxGeometry(trayLen, 2.5, trayWidth);
      const trayMesh = new THREE.Mesh(trayGeo, bootFloorMat);
      trayMesh.position.set(rearSillX - (trayLen / 2), sillY + 1.25, trayCenterZ);
      car3DGroup.add(trayMesh);

      // 1b. Forward Boot Floor Side Tray (in front of wheel arches from bootSideFrontX to archFrontX)
      const frontTrayLen = Math.max(2, archFrontX - bootSideFrontX);
      const frontTrayGeo = new THREE.BoxGeometry(frontTrayLen, 2.5, trayWidth);
      const frontTrayMesh = new THREE.Mesh(frontTrayGeo, bootFloorMat);
      frontTrayMesh.position.set(bootSideFrontX + (frontTrayLen / 2), sillY + 1.25, trayCenterZ);
      car3DGroup.add(frontTrayMesh);

      // 2. Vertical Boot Interior Carpet Side Wall (Behind wheel arch from archRearX to rearSillX)
      const rearWallHeight = Math.max(10, beltY - (sillY + 1.25));
      const rearWallGeo = new THREE.BoxGeometry(trayLen, rearWallHeight, 1.2);
      const rearWallMesh = new THREE.Mesh(rearWallGeo, sideLinerMat);
      rearWallMesh.position.set(rearSillX - (trayLen / 2), sillY + 1.25 + (rearWallHeight / 2), carpetWallZ);
      car3DGroup.add(rearWallMesh);

      // 2b. Forward Vertical Boot Interior Carpet Side Wall (In front of wheel arch from bootSideFrontX to archFrontX)
      const frontWallGeo = new THREE.BoxGeometry(frontTrayLen, rearWallHeight, 1.2);
      const frontWallMesh = new THREE.Mesh(frontWallGeo, sideLinerMat);
      frontWallMesh.position.set(bootSideFrontX + (frontTrayLen / 2), sillY + 1.25 + (rearWallHeight / 2), carpetWallZ);
      car3DGroup.add(frontWallMesh);

      // 3. Upper wall lining sitting safely on top of wheel arch tub (never intersects tyre)
      const upperWallHeight = Math.max(4, beltY - (sillY + 1.25 + tubHeight));
      const upperWallGeo = new THREE.BoxGeometry(tubLen, upperWallHeight, 1.2);
      const upperWallMesh = new THREE.Mesh(upperWallGeo, sideLinerMat);
      upperWallMesh.position.set(rearWheelX, sillY + 1.25 + tubHeight + (upperWallHeight / 2), carpetWallZ);
      car3DGroup.add(upperWallMesh);

      // 4. Horizontal Upper Boot Side Trim Deck / Parcel-Shelf Support Ledge (Caps cavity over the rear wheels out to body flank)
      const deckInnerZ = wallInnerAbsZ - 0.6;
      const deckOuterZ = Math.max(deckInnerZ + 2.0, shoulderZ - 0.6);
      const deckWidth = deckOuterZ - deckInnerZ;
      const deckLen = Math.max(10, (rearSillX - 0.4) - bootSideFrontX);
      const deckGeo = new THREE.BoxGeometry(deckLen, 1.6, deckWidth);
      const deckMesh = new THREE.Mesh(deckGeo, sideLinerMat);
      deckMesh.position.set(bootSideFrontX + (deckLen / 2), beltY - 0.8, side * (deckInnerZ + (deckWidth / 2)));
      car3DGroup.add(deckMesh);

      // 5. Rear Quarter Aperture Trim Cap (Seals rear vertical gap between inner boot wall and outer quarter panel/taillight)
      const rearCapGeo = new THREE.BoxGeometry(1.6, rearWallHeight, deckWidth);
      const rearCapMesh = new THREE.Mesh(rearCapGeo, sideLinerMat);
      rearCapMesh.position.set(rearSillX - 0.8, sillY + 1.25 + (rearWallHeight / 2), side * (deckInnerZ + (deckWidth / 2)));
      car3DGroup.add(rearCapMesh);
    });

    // 3. RETRACTABLE / RIGID TONNEAU PARCEL SHELF (Authentic Modern Luggage Load Cover)
    // Displayed when rear seats are in place and cargo is below the beltline shelf height
    const shelfY = beltY - 0.5;
    const shelfClearance = shelfY - (sillY + 1.25);
    let cargoHeightAboveSill = 0;
    if (fitResult && fitResult.rot) {
      cargoHeightAboveSill = fitResult.rot.h;
    }
    const isCargoBelowShelf = cargoHeightAboveSill <= (isTailgateOpen && isHatch ? shelfClearance + 18 : shelfClearance + 2);

    if (!seatsFolded && !isSaloon && isCargoBelowShelf) {
      const shelfFrontX = cargoBedFrontX + 2;
      const shelfRearX = rearSillX - 6;
      const shelfLen = Math.max(14, shelfRearX - shelfFrontX);
      const shelfWidth = Math.min(cabinWidth - 6, archW + 18);

      const shelfGroup = new THREE.Group();
      shelfGroup.position.set(shelfFrontX, shelfY, 0);
      if (isHatch) {
        hatchParcelShelfGroup = shelfGroup;
      }

      if (isEstate || isSUV) {
        // Modern Retractable Roller Tonneau Cassette & Extended Load Blind
        shelfGroup.rotation.z = 0;

        const cassetteGeo = createSmoothBoxGeo(6.5, 4.2, shelfWidth + 2.0, 1.2, 2);
        const cassetteMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.35,
          metalness: 0.75,
          transparent: isGhost,
          opacity: isGhost ? 0.60 : 1.0
        }), 1.0, 0.60);
        const cassette = new THREE.Mesh(cassetteGeo, cassetteMat);
        cassette.position.set(3.2, 0, 0);
        shelfGroup.add(cassette);

        // Extended durable vinyl / canvas load blind
        const blindGeo = new THREE.BoxGeometry(shelfLen - 6.5, 0.8, shelfWidth);
        const blindMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.82,
          transparent: isGhost,
          opacity: isGhost ? 0.60 : 1.0
        }), 1.0, 0.60);
        const blind = new THREE.Mesh(blindGeo, blindMat);
        blind.position.set(3.2 + (shelfLen - 6.5) / 2, 0.3, 0);
        shelfGroup.add(blind);

        // Ergonomic center pull handle with bright satin chrome accent
        const handleGeo = createSmoothBoxGeo(3.2, 1.4, 20.0, 0.6, 2);
        const handleMat = new THREE.MeshStandardMaterial({
          color: 0xf8fafc,
          roughness: 0.15,
          metalness: 0.95
        });
        const handle = new THREE.Mesh(handleGeo, handleMat);
        handle.position.set(shelfLen - 1.6, 0.4, 0);
        shelfGroup.add(handle);

      } else {
        // Modern Moulded Composite Carpet Parcel Shelf (Hatchback)
        // Tilts upwards naturally when tailgate is open (supported by cords attached to tailgate)
        const shelfTilt = (isTailgateOpen && isHatch) ? 0.38 : 0;
        shelfGroup.rotation.z = shelfTilt;

        const shelfGeo = createSmoothBoxGeo(shelfLen, 2.2, shelfWidth, 1.2, 2);
        const shelfMat = tagXRayMaterial(new THREE.MeshStandardMaterial({
          color: 0x243247, // Anthracite molded carpet with visible contrast
          roughness: 0.88,
          metalness: 0.08,
          transparent: isGhost,
          opacity: isGhost ? 0.65 : 1.0
        }), 1.0, 0.65);
        const shelfMesh = new THREE.Mesh(shelfGeo, shelfMat);
        shelfMesh.position.set(shelfLen / 2, 0, 0);
        shelfGroup.add(shelfMesh);

        // Front Rubber Pivot Pin Bosses
        [-1, 1].forEach(side => {
          const pinGeo = new THREE.CylinderGeometry(1.2, 1.2, 3.2, 12);
          const pinMat = new THREE.MeshStandardMaterial({ color: 0x090e17, roughness: 0.8 });
          const pin = new THREE.Mesh(pinGeo, pinMat);
          pin.rotation.x = Math.PI / 2;
          pin.position.set(1.5, 0, side * ((shelfWidth / 2) + 1.2));
          shelfGroup.add(pin);
        });

      }

      car3DGroup.add(shelfGroup);
    }

    // 4. CHROME LUGGAGE LASHING D-RINGS (4 boot floor corners)
    const tieDownPlateGeo = new THREE.BoxGeometry(3.6, 0.3, 3.6);
    const tieDownPlateMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const tieDownRingGeo = new THREE.TorusGeometry(1.2, 0.28, 6, 12);
    const tieDownXOffsets = [cargoBedFrontX + 8, rearSillX - 8];
    const tieDownZOffsets = [-(archW / 2) + 5, (archW / 2) - 5];

    tieDownXOffsets.forEach(tx => {
      tieDownZOffsets.forEach(tz => {
        const plate = new THREE.Mesh(tieDownPlateGeo, tieDownPlateMat);
        plate.position.set(tx, sillY + 1.4, tz);
        car3DGroup.add(plate);

        const dRing = new THREE.Mesh(tieDownRingGeo, chromeMat);
        dRing.rotation.x = Math.PI / 2;
        dRing.position.set(tx, sillY + 1.6, tz);
        car3DGroup.add(dRing);
      });
    });

    // 5. RECESSED FROSTED LED BOOT COURTESY LAMP (Left Wall)
    const lampBezelGeo = createSmoothBoxGeo(5.2, 2.8, 1.2, 0.5, 1);
    const lampBezel = new THREE.Mesh(lampBezelGeo, trimMat);
    lampBezel.position.set(rearSillX - 16, beltY - 6, halfTailgateW - 0.6);
    car3DGroup.add(lampBezel);

    const lampLensGeo = createSmoothBoxGeo(4.2, 2.0, 0.8, 0.4, 1);
    const lampLensMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x93c5fd,
      emissiveIntensity: isTailgateOpen ? 1.8 : 0.2,
      roughness: 0.1
    });
    const lampLens = new THREE.Mesh(lampLensGeo, lampLensMat);
    lampLens.position.set(rearSillX - 16, beltY - 6, halfTailgateW - 0.2);
    car3DGroup.add(lampLens);

    // 6. BOOT ELASTIC STORAGE NET & EMERGENCY HAZARD WARNING TRIANGLE (Right Wall)
    const netLen = Math.max(14, rearSillX - (rearWheelX + (tubLen / 2)) - 2);
    const netHeight = Math.max(10, (beltY - sillY) * 0.45);
    if (netLen > 8) {
      const netGeo = new THREE.PlaneGeometry(netLen, netHeight);
      const netMat = new THREE.MeshStandardMaterial({
        map: getNettingTexture(),
        transparent: true,
        opacity: 0.85,
        roughness: 0.8,
        side: THREE.DoubleSide
      });
      const netMesh = new THREE.Mesh(netGeo, netMat);
      netMesh.position.set(rearSillX - (netLen / 2) - 3, sillY + 4 + (netHeight / 2), -(halfTailgateW) + 2.5);
      car3DGroup.add(netMesh);

      // Elastic Top Band
      const netBandGeo = new THREE.BoxGeometry(netLen + 1, 0.8, 0.8);
      const netBand = new THREE.Mesh(netBandGeo, trimMat);
      netBand.position.set(rearSillX - (netLen / 2) - 3, sillY + 4 + netHeight, -(halfTailgateW) + 2.5);
      car3DGroup.add(netBand);

      // Roadside Emergency Warning Triangle in slim red case tucked in net
      const triCaseGeo = createSmoothBoxGeo(Math.min(22, netLen - 2), 4.2, 3.2, 0.8, 1);
      const triCaseMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4, metalness: 0.1 });
      const triCase = new THREE.Mesh(triCaseGeo, triCaseMat);
      triCase.position.set(rearSillX - (netLen / 2) - 3, sillY + 3.8, -(halfTailgateW) + 3.2);
      car3DGroup.add(triCase);
    }

    // 7. 12V 120W DC AUXILIARY POWER SOCKET (Left Wall Sill)
    const socketGeo = new THREE.CylinderGeometry(1.6, 1.6, 1.2, 16);
    const socket = new THREE.Mesh(socketGeo, trimMat);
    socket.rotation.x = Math.PI / 2;
    socket.position.set(rearSillX - 8, sillY + 8, halfTailgateW - 0.8);
    car3DGroup.add(socket);

    const socketCapGeo = new THREE.BoxGeometry(2.4, 2.4, 0.6);
    const socketCap = new THREE.Mesh(socketCapGeo, chromeMat);
    socketCap.position.set(rearSillX - 8, sillY + 8, halfTailgateW - 0.2);
    car3DGroup.add(socketCap);



    // Front Bucket Seats (UK Right Hand Drive: Driver at -Z, Passenger at +Z)
    const seatZOffset = (totalCarWidth / 4) - 6;
    const driverSeat = createSeat3D(44, 22, false);
    driverSeat.position.set(frontSeatsX, cabinFloorY, -seatZOffset); // Driver on RIGHT side (-Z)
    const isPassReclined = fitResult && fitResult.mode === 'passenger';
    const passSeat = createSeat3D(44, 22, isPassReclined);
    passSeat.position.set(frontSeatsX, cabinFloorY, seatZOffset); // Passenger on LEFT side (+Z)
    car3DGroup.add(driverSeat);
    car3DGroup.add(passSeat);

    // Cockpit Dashboard, Instrument Binnacle & Sport Steering Wheel
    const cockpit = createCockpit3D(cabinWidth, cowlX, cowlY, beltY, frontSeatsX, cabinFloorY, totalCarWidth, seatCushionY);
    car3DGroup.add(cockpit);

    // 13. REAR PASSENGER SEATS / FOLDED CARGO FLAT ARCHITECTURE
    const rearSeatGroup = new THREE.Group();
    const rearSeatMat = new THREE.MeshStandardMaterial({ color: 0x121b2b, roughness: 0.72 });
    const rearBolsterMat = new THREE.MeshStandardMaterial({ color: 0x0c1320, roughness: 0.85 });
    const carpetBackMat = new THREE.MeshStandardMaterial({ color: 0x162234, roughness: 0.90 });
    const chromeMatLocal = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.92, roughness: 0.14 });
    const rearSeatWidth = cabinWidth - 6;

    if (seatsFolded) {
      // FOLDED REAR SEATS FLAT (60/40 Split Heavy-Duty Cargo Deck spanning exactly rearHingeX -> cargoFoldedFrontX)
      const foldedLen = Math.max(20, foldedTotalLen - fixedBootLen);
      const foldedY = sillY + 1.25;
      const split60Width = rearSeatWidth * 0.60;
      const split40Width = rearSeatWidth * 0.40;
      const splitGap = 1.0;

      // Lower folded cushion base underneath folded backrest
      const foldedBaseHeight = Math.max(8, sillY - cabinFloorY);
      const foldedBaseGeo = new THREE.BoxGeometry(foldedLen - 2, foldedBaseHeight, rearSeatWidth - 4);
      const foldedBase = new THREE.Mesh(foldedBaseGeo, rearBolsterMat);
      foldedBase.position.set(rearHingeX - (foldedLen / 2), cabinFloorY + (foldedBaseHeight / 2), 0);
      rearSeatGroup.add(foldedBase);

      // 60% Left Folded Backrest (Passenger side, +Z) flush with boot floor (top at sillY + 2.5)
      const left60Geo = new THREE.BoxGeometry(foldedLen, 2.5, split60Width - splitGap);
      const left60 = new THREE.Mesh(left60Geo, carpetBackMat);
      const leftZ = (rearSeatWidth / 2) - (split60Width / 2);
      left60.position.set(rearHingeX - (foldedLen / 2), foldedY, leftZ);
      addCadEdges(left60, 0x38bdf8);
      rearSeatGroup.add(left60);

      // 40% Right Folded Backrest (Driver side, -Z) flush with boot floor (top at sillY + 2.5)
      const right40Geo = new THREE.BoxGeometry(foldedLen, 2.5, split40Width - splitGap);
      const right40 = new THREE.Mesh(right40Geo, carpetBackMat);
      const rightZ = -(rearSeatWidth / 2) + (split40Width / 2);
      right40.position.set(rearHingeX - (foldedLen / 2), foldedY, rightZ);
      addCadEdges(right40, 0x38bdf8);
      rearSeatGroup.add(right40);

      // Longitudinal Luggage Skid Rails (anti-scratch cargo ribs along deck floor)
      [
        -(rearSeatWidth / 2) + (split40Width * 0.3),
        -(rearSeatWidth / 2) + (split40Width * 0.7),
        (rearSeatWidth / 2) - (split60Width * 0.25),
        (rearSeatWidth / 2) - (split60Width * 0.55),
        (rearSeatWidth / 2) - (split60Width * 0.85)
      ].forEach(ribZ => {
        const ribGeo = new THREE.BoxGeometry(Math.max(8, foldedLen - 10), 0.4, 1.8);
        const rib = new THREE.Mesh(ribGeo, chromeMatLocal);
        rib.position.set(rearHingeX - (foldedLen / 2), sillY + 2.55, ribZ);
        rearSeatGroup.add(rib);
      });

      // Chrome Seatback Split Latch Releases on Shoulder
      [-split40Width / 2, split60Width / 2].forEach(offsetZ => {
        const latchGeo = new THREE.BoxGeometry(4.5, 0.8, 5.0);
        const latch = new THREE.Mesh(latchGeo, chromeMatLocal);
        latch.position.set(rearHingeX - 4, sillY + 2.6, offsetZ);
        rearSeatGroup.add(latch);

        // Red unlatched indicator flag
        const redFlagGeo = new THREE.BoxGeometry(1.2, 0.4, 2.0);
        const redFlag = new THREE.Mesh(redFlagGeo, new THREE.MeshBasicMaterial({ color: 0xef4444 }));
        redFlag.position.set(rearHingeX - 4, sillY + 3.0, offsetZ);
        rearSeatGroup.add(redFlag);
      });

      // Folded Headrests nestled at the front edge of folded seatbacks against front seat backrests
      [-1, 1].forEach(side => {
        const headFoldGeo = new THREE.BoxGeometry(11, 14, 20);
        const headFold = new THREE.Mesh(headFoldGeo, rearSeatMat);
        headFold.position.set(cargoFoldedFrontX - 5.5, sillY + 4.5, side * (rearSeatWidth * 0.28));
        headFold.rotation.z = 0.22;
        rearSeatGroup.add(headFold);
      });

      // Twin Metallic Pivot Hinges at rear floor juncture
      [-rearSeatWidth * 0.35, 0, rearSeatWidth * 0.35].forEach(hz => {
        const hingeGeo = new THREE.CylinderGeometry(1.6, 1.6, 4.0, 12);
        const hinge = new THREE.Mesh(hingeGeo, chromeMatLocal);
        hinge.rotation.z = Math.PI / 2;
        hinge.position.set(rearHingeX, foldedY - 0.5, hz);
        rearSeatGroup.add(hinge);
      });

    } else {
      // SEATS UPRIGHT: REAL AUTOMOTIVE BENCH (Elevated Theater Seating with authentic boot partition backing)
      const rearCushionY = seatCushionY + 2; // e.g. 58 cm
      const benchHeight = Math.max(16, rearCushionY - cabinFloorY - 5);
      const benchLen = 44;
      const cushionCenterX = rearHingeX - (benchLen / 2) - 1;

      // 1. Lower Cushion Foundation Platform
      const benchBaseGeo = new THREE.BoxGeometry(benchLen, benchHeight, rearSeatWidth - 2);
      const benchBase = new THREE.Mesh(benchBaseGeo, rearBolsterMat);
      benchBase.position.set(cushionCenterX, cabinFloorY + (benchHeight / 2), 0);
      rearSeatGroup.add(benchBase);

      // 2. Sculpted Passenger Bench Top with 3 Passenger Seating Wells
      const benchCushionGeo = new THREE.BoxGeometry(benchLen + 2, 6, rearSeatWidth);
      const benchCushion = new THREE.Mesh(benchCushionGeo, rearSeatMat);
      benchCushion.position.set(cushionCenterX, rearCushionY - 2, 0);
      rearSeatGroup.add(benchCushion);

      // Lateral Thigh Bolsters on outer edges
      [-1, 1].forEach(side => {
        const rBolsterGeo = new THREE.BoxGeometry(benchLen - 2, 5.5, 5.5);
        const rBolster = new THREE.Mesh(rBolsterGeo, rearBolsterMat);
        rBolster.position.set(cushionCenterX, rearCushionY + 1.0, side * ((rearSeatWidth / 2) - 3.2));
        rearSeatGroup.add(rBolster);
      });

      // Thigh support front waterfall curved lip
      const waterfallGeo = new THREE.CylinderGeometry(4.0, 4.0, rearSeatWidth - 4, 16, 1, false, 0, Math.PI / 2);
      const waterfall = new THREE.Mesh(waterfallGeo, rearSeatMat);
      waterfall.rotation.z = Math.PI / 2;
      waterfall.rotation.y = Math.PI / 2;
      waterfall.position.set(cushionCenterX - (benchLen / 2), rearCushionY - 3.0, 0);
      rearSeatGroup.add(waterfall);

      // 3. 60/40 Split Contoured Backrest with 12° natural recline
      const rBackHeight = 54;
      const rBackThick = 9;
      const rBackRecline = -0.14; // Reclines towards rear (+X)
      const rBackBaseX = rearHingeX - 2;
      const rBackBaseY = rearCushionY - 1;
      const rBackX = rBackBaseX + (rBackHeight / 2) * Math.sin(-rBackRecline);
      const rBackY = rBackBaseY + (rBackHeight / 2) * Math.cos(-rBackRecline);

      const split60Width = rearSeatWidth * 0.59;
      const split40Width = rearSeatWidth * 0.39;
      const leftZ = (rearSeatWidth / 2) - (split60Width / 2);
      const rightZ = -(rearSeatWidth / 2) + (split40Width / 2);

      // 60% Left Section (Passenger side)
      const leftBackGeo = new THREE.BoxGeometry(rBackThick, rBackHeight, split60Width);
      const leftBack = new THREE.Mesh(leftBackGeo, rearSeatMat);
      leftBack.position.set(rBackX, rBackY, leftZ);
      leftBack.rotation.z = rBackRecline;
      addCadEdges(leftBack, 0x38bdf8);
      rearSeatGroup.add(leftBack);

      // 40% Right Section (Driver side)
      const rightBackGeo = new THREE.BoxGeometry(rBackThick, rBackHeight, split40Width);
      const rightBack = new THREE.Mesh(rightBackGeo, rearSeatMat);
      rightBack.position.set(rBackX, rBackY, rightZ);
      rightBack.rotation.z = rBackRecline;
      addCadEdges(rightBack, 0x38bdf8);
      rearSeatGroup.add(rightBack);

      // Carpeted Protective Boot-Facing Backing Panels (visible through open boot)
      const leftCarpetGeo = new THREE.BoxGeometry(1.2, rBackHeight - 2, split60Width - 2);
      const leftCarpet = new THREE.Mesh(leftCarpetGeo, carpetBackMat);
      leftCarpet.position.set(rBackX + (rBackThick / 2) + 0.6, rBackY, leftZ);
      leftCarpet.rotation.z = rBackRecline;
      rearSeatGroup.add(leftCarpet);

      const rightCarpetGeo = new THREE.BoxGeometry(1.2, rBackHeight - 2, split40Width - 2);
      const rightCarpet = new THREE.Mesh(rightCarpetGeo, carpetBackMat);
      rightCarpet.position.set(rBackX + (rBackThick / 2) + 0.6, rBackY, rightZ);
      rightCarpet.rotation.z = rBackRecline;
      rearSeatGroup.add(rightCarpet);

      // Center Fold-Down Armrest with Dual Cupholders
      const armrestGeo = new THREE.BoxGeometry(rBackThick + 1.2, rBackHeight * 0.62, 14.5);
      const armrest = new THREE.Mesh(armrestGeo, rearBolsterMat);
      armrest.position.set(rBackX - 0.6, rBackY - 3, 0);
      armrest.rotation.z = rBackRecline;
      rearSeatGroup.add(armrest);

      // Cupholder recesses in armrest
      [-3.2, 3.2].forEach(cz => {
        const cupGeo = new THREE.CylinderGeometry(2.0, 1.8, 1.2, 16);
        const cup = new THREE.Mesh(cupGeo, new THREE.MeshStandardMaterial({ color: 0x060910, roughness: 0.9 }));
        cup.position.set(rBackX - 5.0, rBackY - 2, cz);
        cup.rotation.z = rBackRecline;
        rearSeatGroup.add(cup);
      });

      // 4. Three Ergonomic Headrests (Left, Center Low-Profile, Right) on Chrome Steel Posts
      const rHeadTopY = rBackBaseY + rBackHeight * Math.cos(-rBackRecline);
      const rHeadTopX = rBackBaseX + rBackHeight * Math.sin(-rBackRecline);

      [
        { z: -rearSeatWidth * 0.30, w: 20, h: 12, d: 8.5, center: false },
        { z: 0,                     w: 16, h: 9.5, d: 7.0, center: true },
        { z:  rearSeatWidth * 0.30, w: 20, h: 12, d: 8.5, center: false }
      ].forEach(h => {
        // Dual Chrome Steel Support Posts
        [-3.5, 3.5].forEach(postOffset => {
          const postGeo = new THREE.CylinderGeometry(0.65, 0.65, 5.0, 10);
          const post = new THREE.Mesh(postGeo, chromeMatLocal);
          post.position.set(rHeadTopX - 1.5, rHeadTopY + 1.8, h.z + postOffset);
          post.rotation.z = -0.04;
          rearSeatGroup.add(post);
        });

        // Sculpted Headrest Cushion (naturally upright & forward of seat top)
        const headGeo = new THREE.BoxGeometry(h.d, h.h, h.w);
        const head = new THREE.Mesh(headGeo, rearSeatMat);
        head.position.set(rHeadTopX - 3.0, rHeadTopY + 4.8 + (h.center ? -1.2 : 0), h.z);
        head.rotation.z = -0.02;
        rearSeatGroup.add(head);

        // Front Comfort Contact Pad
        const padGeo = new THREE.BoxGeometry(1.6, h.h - 2, h.w - 2.5);
        const pad = new THREE.Mesh(padGeo, rearBolsterMat);
        pad.position.set(rHeadTopX - 6.0, rHeadTopY + 4.8 + (h.center ? -1.2 : 0), h.z);
        pad.rotation.z = -0.02;
        rearSeatGroup.add(pad);
      });

      // 5. Seatbelt Latch Buckles with Red Push Buttons nestled in seat crease
      const benchY = rearCushionY;
      [-rearSeatWidth * 0.20, rearSeatWidth * 0.20].forEach(bz => {
        const buckleGeo = new THREE.BoxGeometry(2.5, 4.5, 2.8);
        const buckleMat = new THREE.MeshStandardMaterial({ color: 0x090e17, roughness: 0.8 });
        const buckle = new THREE.Mesh(buckleGeo, buckleMat);
        buckle.position.set(rearHingeX - 5, benchY + 2.5, bz);
        buckle.rotation.z = 0.25;
        rearSeatGroup.add(buckle);

        const redBtnGeo = new THREE.BoxGeometry(2.6, 1.2, 2.0);
        const redBtnMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 });
        const redBtn = new THREE.Mesh(redBtnGeo, redBtnMat);
        redBtn.position.set(rearHingeX - 5.2, benchY + 4.5, bz);
        redBtn.rotation.z = 0.25;
        rearSeatGroup.add(redBtn);
      });

      // 6. Chrome Top-Shoulder Seat Fold Release Handles (outer top shoulders)
      [-rearSeatWidth * 0.42, rearSeatWidth * 0.42].forEach(sz => {
        const handleGeo = new THREE.BoxGeometry(4.0, 1.4, 5.0);
        const handle = new THREE.Mesh(handleGeo, chromeMatLocal);
        handle.position.set(rHeadTopX + 1.0, rHeadTopY - 1.0, sz);
        rearSeatGroup.add(handle);
      });
    }
    car3DGroup.add(rearSeatGroup);

    // Soft Ground Ambient Occlusion Shadow & Wheel Contact Patches
    const shadowGeo = new THREE.PlaneGeometry(rearBumperX - carFrontX + 48, totalCarWidth + 36);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: getSoftShadowTexture(),
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    const shadowPlate = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlate.rotation.x = -Math.PI / 2;
    shadowPlate.position.set((carFrontX + rearBumperX) / 2, groundY + 0.2, 0);
    car3DGroup.add(shadowPlate);

    const tireShadowMat = new THREE.MeshBasicMaterial({
      map: getTireShadowTexture(),
      transparent: true,
      opacity: 0.90,
      depthWrite: false
    });
    wheelPositions.forEach(([wx, wy, wz]) => {
      const tireShadowGeo = new THREE.PlaneGeometry(wheelRadius * 1.6, wheelWidth + 12);
      const tireShadow = new THREE.Mesh(tireShadowGeo, tireShadowMat);
      tireShadow.rotation.x = -Math.PI / 2;
      tireShadow.position.set(wx, groundY + 0.3, wz);
      car3DGroup.add(tireShadow);
    });

    scene.add(car3DGroup);
  }

  // 11. APERTURE CAD BOUNDARY GATE (Independent overlay — never triggers car rebuild)
  if (isApertureColliding || isIngressMode) {
    apertureOverlayGroup = new THREE.Group();
    const apSpanX = Math.abs(rearSillX - roofRearX);
    const apSpanY = Math.max(1, roofTopY - (sillY + 2.0));
    const apTilt = isSaloon ? 0 : Math.atan2(apSpanX, apSpanY);

    const apCenterDist = apHeight / 2;
    const apCenterX = rearSillX - apCenterDist * Math.sin(apTilt);
    const apCenterY = (sillY + 2.0) + apCenterDist * Math.cos(apTilt);

    const apFrameMat = new THREE.LineBasicMaterial({
      color: isApertureColliding ? 0xef4444 : 0x38bdf8,
      linewidth: 2.5
    });

    const apPoints = [
      new THREE.Vector3(0, -apHeight / 2, -apWidth / 2),
      new THREE.Vector3(0, -apHeight / 2, apWidth / 2),
      new THREE.Vector3(0, apHeight / 2, apWidth / 2),
      new THREE.Vector3(0, apHeight / 2, -apWidth / 2)
    ];
    const apGeo = new THREE.BufferGeometry().setFromPoints(apPoints);
    const apLine = new THREE.LineLoop(apGeo, apFrameMat);
    apLine.position.set(apCenterX, apCenterY, 0);
    apLine.rotation.z = apTilt;
    apertureOverlayGroup.add(apLine);

    if (isApertureColliding) {
      const barrierGeo = new THREE.PlaneGeometry(apWidth, apHeight);
      const barrierMat = new THREE.MeshBasicMaterial({
        color: 0xef4444,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide
      });
      const barrierMesh = new THREE.Mesh(barrierGeo, barrierMat);
      barrierMesh.position.set(apCenterX, apCenterY, 0);
      barrierMesh.rotation.y = Math.PI / 2;
      barrierMesh.rotation.x = apTilt;
      apertureOverlayGroup.add(barrierMesh);
    }

    scene.add(apertureOverlayGroup);
  }

  // 12. PHYSICAL CARGO BOX (High-contrast 1:1 CAD scale, multi-angle positioning)
  if (fitResult && fitResult.rot) {
    const rot = fitResult.rot;
    const boxGeo = new THREE.BoxGeometry(rot.l, rot.h, rot.w);

    let boxColor = 0x10b981; // Friendly emerald green
    let edgeColor = 0x059669;
    if (fitResult.status === 'tight') {
      boxColor = 0xf59e0b; // Friendly warm amber
      edgeColor = 0xd97706;
    } else if (fitResult.status === 'angled') {
      boxColor = 0x3b82f6; // Friendly royal sapphire
      edgeColor = 0x2563eb;
    } else if (fitResult.status === 'colliding') {
      boxColor = 0xef4444; // Friendly coral red
      edgeColor = 0xdc2626;
    }

    const boxMat = new THREE.MeshPhysicalMaterial({
      color: boxColor,
      roughness: 0.32,
      metalness: 0.1,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
      transparent: true,
      opacity: 0.88
    });

    const createSingleBoxWithColor = (l, w, h, col, edCol) => {
      const geo = createSmoothBoxGeo(l, h, w, 2.0, 2);
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(col),
        metalness: 0.12,
        roughness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        transparent: true,
        opacity: 0.90
      });
      return new THREE.Mesh(geo, mat);
    };

    cargo3DMesh = new THREE.Group();

    if (fitResult && fitResult.bundle) {
      const bId = fitResult.bundle.id;
      const items = fitResult.bundle.items;

      if (bId === 'airport-run') {
        const bag1 = create3DSuitcase(55, 40, 20, items[0].color, items[0].edgeColor);
        bag1.position.set(0, 10, -20.5);
        const bag2 = create3DSuitcase(55, 40, 20, items[1].color, items[1].edgeColor);
        bag2.position.set(0, 10, 20.5);
        const bag3 = create3DSuitcase(55, 40, 20, items[2].color, items[2].edgeColor);
        bag3.position.set(0, 30.5, -20.5);
        const bag4 = create3DSuitcase(55, 40, 20, items[3].color, items[3].edgeColor);
        bag4.position.set(0, 30.5, 20.5);
        cargo3DMesh.add(bag1, bag2, bag3, bag4);

      } else if (bId === 'family-holiday') {
        const sc1 = create3DSuitcase(70, 48, 28, items[0].color, items[0].edgeColor);
        sc1.position.set(0, 14, -24.5);
        const sc2 = create3DSuitcase(70, 48, 28, items[1].color, items[1].edgeColor);
        sc2.position.set(0, 14, 24.5);
        const stroller = create3DStroller(85, 60, 38, items[2].color, items[2].edgeColor);
        stroller.position.set(0, 28 + 19, 0);
        cargo3DMesh.add(sc1, sc2, stroller);

      } else if (bId === 'golf-weekend') {
        const gb1 = create3DGolfBag(122, 32, 30, items[0].color, items[0].edgeColor);
        gb1.position.set(-15, 15, -17);
        const gb2 = create3DGolfBag(122, 32, 30, items[1].color, items[1].edgeColor);
        gb2.position.set(-15, 15, 17);
        const duf1 = create3DDuffel(52, 30, 26, items[2].color, items[2].edgeColor);
        duf1.position.set(40, 13, -17);
        const duf2 = create3DDuffel(52, 30, 26, items[3].color, items[3].edgeColor);
        duf2.position.set(40, 13, 17);
        cargo3DMesh.add(gb1, gb2, duf1, duf2);

      } else if (bId === 'camping-weekend') {
        const tent = create3DDuffel(75, 30, 30, items[0].color, items[0].edgeColor);
        tent.rotation.y = Math.PI / 2;
        tent.position.set(-18, 15, 0);
        const cooler = create3DCooler(58, 40, 42, '#0284c7');
        cooler.position.set(18, 21, -14);
        const duf1 = create3DDuffel(60, 32, 28, items[2].color, items[2].edgeColor);
        duf1.position.set(18, 14, 20);
        const duf2 = create3DDuffel(60, 32, 28, items[3].color, items[3].edgeColor);
        duf2.position.set(18, 42 + 14, -14); // Stacked flush on top of cooler lid!
        cargo3DMesh.add(tent, cooler, duf1, duf2);

      } else if (bId === 'ikea-haul') {
        const bookcase = create3DFlatpack(205, 30, 13, items[0].color, items[0].edgeColor, 'IKEA Billy Bookcase');
        bookcase.position.set(-15, 6.5, -16);
        const desk = create3DFlatpack(135, 65, 12, items[1].color, items[1].edgeColor, 'Flat-pack Desk');
        desk.position.set(15, 6, 16);
        cargo3DMesh.add(bookcase, desk);
      }
    } else {
      const activePreset = document.querySelector('.preset-btn.active');
      const presetName = fitResult.presetName || (activePreset ? (activePreset.dataset.name || activePreset.textContent || '') : '');

      const createItemModel = (col, edCol) => {
        return createCargoItem3D(rot, presetName, col, edCol);
      };

      if (itemQuantity === 1) {
        cargo3DMesh.add(createItemModel(boxColor, edgeColor));
      } else if (itemQuantity === 2) {
        const rotL = rot.l, rotW = rot.w, rotH = rot.h;
        const canSide = (rotW * 2 + 2 <= car.wheel_arch_width);
        const canStack = (rotH * 2 + 2 <= car.roof_height);
        const canFtb = (rotL * 2 + 2 <= currentFloorLen);

        const b1 = createItemModel(boxColor, edgeColor);
        const b2 = createItemModel('#334155', '#cbd5e1');

        if (canSide || (!canStack && !canFtb)) {
          const offsetZ = (rotW / 2) + 0.8;
          b1.position.set(0, 0, -offsetZ);
          b2.position.set(0, 0, offsetZ);
        } else if (canStack) {
          b1.position.set(0, 0, 0);
          b2.position.set(0, rotH + 0.8, 0);
        } else {
          const offsetX = (rotL / 2) + 1.0;
          b1.position.set(-offsetX, 0, 0);
          b2.position.set(offsetX, 0, 0);
        }
        cargo3DMesh.add(b1, b2);
      } else if (itemQuantity === 3) {
        const rotL = rot.l, rotW = rot.w, rotH = rot.h;
        const canSide = (rotW * 3 + 4 <= car.wheel_arch_width);
        const canStack = (rotH * 3 + 4 <= car.roof_height);

        const b1 = createItemModel(boxColor, edgeColor);
        const b2 = createItemModel('#334155', '#cbd5e1');
        const b3 = createItemModel('#065f46', '#6ee7b7');

        if (canSide) {
          const step = rotW + 1.0;
          b1.position.set(0, 0, -step);
          b2.position.set(0, 0, 0);
          b3.position.set(0, 0, step);
        } else if (canStack) {
          const step = rotH + 1.0;
          b1.position.set(0, 0, 0);
          b2.position.set(0, step, 0);
          b3.position.set(0, step * 2, 0);
        } else {
          const offsetZ = (rotW / 2) + 0.8;
          b1.position.set(0, 0, -offsetZ);
          b2.position.set(0, 0, offsetZ);
          b3.position.set(0, rotH + 0.8, 0);
        }
        cargo3DMesh.add(b1, b2, b3);
      }
    }

    // Stowed positions and pivots
    cargoSimulationBaseGroup = new THREE.Group();

    // SLOPE-AWARE SAFE CARGO BOUNDS:
    // In production hatchbacks and estates, the tailgate slopes forward significantly from sill to roof.
    // We calculate the inner surface of the tailgate at the top height of this specific cargo item
    // so items never penetrate the closed rear window!
    const hatchSpanY = Math.max(1, roofTopY - (sillY + 4));
    const slopeRatio = Math.max(0, Math.min(1, rot.h / hatchSpanY));
    const innerTailgateXAtTop = isSaloon
      ? (rearSillX - 2)
      : (rearSillX - ((rearSillX - roofRearX) * slopeRatio));

    // Safe longitudinal boundaries:
    // Rear face (posX + rot.l / 2) must clear inner tailgate glass at cargo top
    // Front face (posX - rot.l / 2) must stay behind front seatbacks / cargo bed front
    const maxSafePosX = (innerTailgateXAtTop - 4) - (rot.l / 2);
    const minSafePosX = cargoBedFrontX + (rot.l / 2) + (seatsFolded ? 4 : 2);

    let defaultPosX;
    if (fitResult.status === 'colliding') {
      // Stopped by the upright rear seats or front seatbacks, so it visibly sticks out past the rear sill!
      defaultPosX = cargoBedFrontX + (rot.l / 2) + 2;
    } else if (minSafePosX <= maxSafePosX) {
      // Comfortably fits: center stably within the safe clearance zone
      defaultPosX = (minSafePosX + maxSafePosX) / 2;
    } else {
      // Snug fit: position resting safely behind seatback datum, NEVER forward into the seats!
      defaultPosX = cargoBedFrontX + (rot.l / 2) + 2;
    }

    if (fitResult.status === 'colliding') {
      // Colliding items stop firmly behind seatbacks (cargoBedFrontX + 2) and protrude out tailgate
      if (fitResult.bundle) {
        cargo3DMesh.position.set(defaultPosX, sillY + 2.5, 0);
      } else {
        cargo3DMesh.position.set(defaultPosX, sillY + (rot.h / 2) + 2.5, 0);
      }
      cargoSimulationBaseGroup.add(cargo3DMesh);

    } else if (fitResult.mode === 'pitch') {
      // Propped on seatback: pivot at rear sill floor contact
      const pivot = new THREE.Group();
      const pitchPivotX = Math.min(rearSillX - 6, innerTailgateXAtTop - 4);
      pivot.position.set(pitchPivotX, sillY + 2.5, 0);
      cargo3DMesh.position.set(-(rot.l / 2), rot.h / 2, 0);
      pivot.rotation.z = -(fitResult.angle * Math.PI) / 180;
      pivot.add(cargo3DMesh);
      cargoSimulationBaseGroup.add(pivot);

    } else if (fitResult.mode === 'yaw') {
      // Diagonal corner-to-corner across cargo floor: account for rotated length span
      const rad = (fitResult.angle * Math.PI) / 180;
      const halfExtX = (rot.l / 2) * Math.cos(rad) + (rot.w / 2) * Math.sin(Math.abs(rad));
      const maxYawX = (innerTailgateXAtTop - 4) - halfExtX;
      const minYawX = cargoBedFrontX + halfExtX + (seatsFolded ? 4 : 2);
      const yawPosX = (minYawX <= maxYawX) ? (minYawX + maxYawX) / 2 : maxYawX;
      cargo3DMesh.position.set(yawPosX, sillY + (rot.h / 2) + 2.5, 0);
      cargo3DMesh.rotation.y = rad;
      cargoSimulationBaseGroup.add(cargo3DMesh);

    } else if (fitResult.mode === 'roll') {
      // Banked against sidewall: contact lift keeps bottom corner exactly on floor
      const rad = (fitResult.angle * Math.PI) / 180;
      const contactY = (rot.w / 2) * Math.sin(Math.abs(rad)) + (rot.h / 2) * Math.cos(rad);
      cargo3DMesh.position.set(defaultPosX, sillY + 2.5 + contactY, 0);
      cargo3DMesh.rotation.x = rad;
      cargoSimulationBaseGroup.add(cargo3DMesh);

    } else if (fitResult.mode === 'ingress') {
      // Demonstrating entry through the aperture opening: contact lift and positioned at tailgate
      const rad = (fitResult.angle * Math.PI) / 180;
      const contactY = (rot.w / 2) * Math.sin(Math.abs(rad)) + (rot.h / 2) * Math.cos(rad);
      cargo3DMesh.position.set(rearSillX + 16, sillY + 2.5 + contactY, 0);
      cargo3DMesh.rotation.x = rad;
      cargoSimulationBaseGroup.add(cargo3DMesh);

    } else if (fitResult.mode === 'center' && itemQuantity === 1) {
      // Center through-load: ONLY valid for a single item gliding between front bucket seats
      const centerPosX = (innerTailgateXAtTop - 4) - (rot.l / 2);
      cargo3DMesh.position.set(centerPosX, sillY + (rot.h / 2) + 2.5, 0);
      cargoSimulationBaseGroup.add(cargo3DMesh);

    } else if (fitResult.mode === 'passenger' && itemQuantity === 1) {
      // Reclined Front Passenger Seat: ONLY valid for a single item
      const seatZOffset = (totalCarWidth / 4) - 6;
      const pivot = new THREE.Group();
      const passPivotX = rearSillX - 6;
      pivot.position.set(passPivotX, sillY + 2.5, seatZOffset);
      cargo3DMesh.position.set(-(rot.l / 2), rot.h / 2, 0);
      const inclineAngle = (fitResult.angle !== undefined && fitResult.angle !== null) ? fitResult.angle : 5.5;
      pivot.rotation.z = -(inclineAngle * Math.PI) / 180;
      pivot.add(cargo3DMesh);
      cargoSimulationBaseGroup.add(pivot);

    } else {
      // Standard Flat inside boot
      if (fitResult.bundle) {
        // In trip bundles, individual items have local Y=0 as the carpet surface
        cargo3DMesh.position.set(defaultPosX, sillY + 2.5, 0);
      } else {
        // Single items are centered at (0,0,0) with bottom at -rot.h/2
        cargo3DMesh.position.set(defaultPosX, sillY + (rot.h / 2) + 2.5, 0);
      }
      cargoSimulationBaseGroup.add(cargo3DMesh);
    }

    scene.add(cargoSimulationBaseGroup);
  }
  requestRender();
}

/**
 * Animated Loading Simulation:
 * Shows the cargo item gliding from outside the tailgate, rotating to clear
 * the aperture at the required angle, sliding into the cargo bay, and settling
 * into its final stowed position.
 */
function toggleIngressSimulation() {
  if (isIngressSimulating) {
    isIngressSimulating = false;
    if (btnSimulateIngress) btnSimulateIngress.classList.remove('playing');
    if (animBtnLabel) animBtnLabel.textContent = 'Watch It Load';
  } else {
    startIngressSimulation();
  }
}

function startIngressSimulation() {
  if (!lastFitResult || !cargoSimulationBaseGroup) return;
  isIngressSimulating = true;
  ingressSimProgress = 0;
  if (btnSimulateIngress) {
    btnSimulateIngress.classList.add('playing');
    if (animBtnLabel) animBtnLabel.textContent = 'Pause';
  }
  requestRender();
  // Ensure tailgate is open for loading
  if (!isTailgateOpen) {
    if (btnBootToggle) btnBootToggle.click();
  }
}

function updateCargoSimulationFrame(p) {
  if (!cargoSimulationBaseGroup || !lastFitResult || !lastFitResult.rot) return;

  const rearBumperX = 70;
  const rearSillX = rearBumperX - (selectedCar.body_type === 'estate' ? 10 : (selectedCar.body_type === 'saloon' ? 8 : 10));
  const rotL = lastFitResult.rot.l;

  // Calculate positive start offset outside behind the tailgate
  const startOffsetX = (rearBumperX - rearSillX) + Math.min(85, rotL * 0.65) + 26;

  // Smooth monotonic ease-out progression (0 = outside, 1 = stowed, never overshoots 0)
  const clampedP = Math.max(0, Math.min(1, p));
  const t = 1 - Math.pow(1 - clampedP, 2.6);
  const currentX = startOffsetX * (1 - t);

  // Gentle 3.5 cm lift above sill while outside that smoothly settles to 0 on cargo floor
  const currentY = clampedP < 0.75 ? 3.5 * Math.cos((clampedP / 0.75) * (Math.PI / 2)) : 0;
  cargoSimulationBaseGroup.position.set(currentX, currentY, 0);

  // Dynamic Orientation Transitions during loading:
  if (lastFitResult.ingress && !lastFitResult.ingress.direct && lastFitResult.mode !== 'roll') {
    // If cargo needs to roll diagonally to clear aperture, tilt through opening and level out on floor
    const rollTarget = (lastFitResult.ingress.rollAngle * Math.PI) / 180;
    let simRoll = 0;
    if (clampedP < 0.3) {
      simRoll = rollTarget * (clampedP / 0.3);
    } else if (clampedP < 0.65) {
      simRoll = rollTarget;
    } else {
      const subP = (clampedP - 0.65) / 0.35;
      simRoll = rollTarget * (1 - subP);
    }
    cargoSimulationBaseGroup.rotation.x = simRoll;

  } else if (lastFitResult.mode === 'pitch') {
    // Pitch tilt: item enters level through the tailgate opening, then elevates onto seatback as it reaches front
    const pitchRad = (lastFitResult.angle * Math.PI) / 180;
    if (clampedP < 0.5) {
      cargoSimulationBaseGroup.rotation.z = pitchRad; // neutralizes pivot rotation so it glides in level
    } else {
      const subP = (clampedP - 0.5) / 0.5;
      cargoSimulationBaseGroup.rotation.z = pitchRad * (1 - subP);
    }
  } else {
    cargoSimulationBaseGroup.rotation.set(0, 0, 0);
  }
}

document.addEventListener('DOMContentLoaded', init);