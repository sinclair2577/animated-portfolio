/* eslint-env es2021 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import {
  cloudTexture,
  keyboardTexture,
  monitorTexture,
  skyTexture,
  softDiscTexture,
  wallArtTexture,
} from "./studio-art";

const palette = {
  leftWall: ["#e5e5f1", "#343b62"],
  backWall: ["#d7dbec", "#2b3154"],
  floor: ["#dec5a6", "#40364d"],
  floorEdge: ["#bc9874", "#2c2539"],
  floorLine: ["#d2b696", "#3b3249"],
  trim: ["#eeedf5", "#535777"],
  wood: ["#c99a70", "#805f50"],
  woodDark: ["#a57955", "#594338"],
  blueGray: ["#91a4ce", "#56658f"],
  blueShadow: ["#63759d", "#3d486f"],
  rug: ["#b4b9de", "#525779"],
  stitching: ["#e0dfee", "#7b80a1"],
  cream: ["#f5e7cf", "#bca7b6"],
  lavender: ["#a294cc", "#8d79b1"],
  purple: ["#836bb4", "#a18bd1"],
  coral: ["#ce8b78", "#a46285"],
  mint: ["#89ab9b", "#648983"],
  leaves: ["#76a387", "#426d66"],
  leavesDark: ["#5b917a", "#345d5a"],
  stem: ["#59856c", "#52716b"],
  soil: ["#795e50", "#524252"],
  ink: ["#34374c", "#292a42"],
  frame: ["#565973", "#454566"],
  brass: ["#c89358", "#92634e"],
  shade: ["#e5b275", "#c9996b"],
};

const lampColor = "#ffc783";
const glowColor = "#7ce0d3";
const tau = Math.PI * 2;
export const roomRiseDuration = 1200;
const dropDuration = 600;
const dropStagger = 70;
export const roomEntranceDuration =
  roomRiseDuration + dropDuration + 3 * dropStagger;

function noise(i) {
  const value = Math.sin(i * 91.173 + 5.13) * 43758.5453;
  return value - Math.floor(value);
}

function backOut(value) {
  const x = value - 1;
  return 1 + 2.6 * x ** 3 + 1.6 * x ** 2;
}

function curvedMailGeometry(width, height, depth, bevel) {
  const outline = new THREE.Shape();
  const left = -width / 2;
  const bottom = -height / 2;
  outline.moveTo(left, bottom);
  outline.lineTo(-left, bottom);
  outline.lineTo(-left, height * 0.07);
  outline.quadraticCurveTo(-left, height * 0.5, width * 0.12, height * 0.5);
  outline.lineTo(-width * 0.12, height * 0.5);
  outline.quadraticCurveTo(left, height * 0.5, left, height * 0.07);
  outline.closePath();
  const geometry = new THREE.ExtrudeGeometry(outline, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 9,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

export function createStudioRoom(scene, mobile) {
  const colors = Object.fromEntries(
    Object.entries(palette).map(([name, [day, night]]) => {
      const material = new THREE.MeshStandardMaterial({
        color: day,
        roughness: 0.88,
      });
      material.userData.themeColor = name;
      return [
        name,
        { day: new THREE.Color(day), night: new THREE.Color(night), material },
      ];
    }),
  );
  const geometries = new Map();
  const materials = new Set(
    Object.values(colors).map(({ material }) => material),
  );
  const textures = new Set();
  const interactiveMaterials = [];
  const objects = {};
  const hotspots = [];

  function register(material) {
    materials.add(material);
    if (material.map) textures.add(material.map);
    return material;
  }

  function basic(options) {
    return register(new THREE.MeshBasicMaterial(options));
  }

  function geometry(key, factory) {
    if (!geometries.has(key)) geometries.set(key, factory());
    return geometries.get(key);
  }

  function place(parent, object, x, y, z) {
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }

  function group(parent, x = 0, y = 0, z = 0) {
    return place(parent, new THREE.Group(), x, y, z);
  }

  function mesh(parent, shape, material, x, y, z) {
    const paint =
      typeof material === "string" ? colors[material].material : material;
    const object = place(parent, new THREE.Mesh(shape, paint), x, y, z);
    object.receiveShadow = paint.isMeshStandardMaterial === true;
    return object;
  }

  function box(parent, material, x, y, z, w, h, d, radius = 0.075) {
    const shape = geometry(
      ["box", w, h, d, radius].join(":"),
      () => new RoundedBoxGeometry(w, h, d, 1, radius),
    );
    return mesh(parent, shape, material, x, y, z);
  }

  function cylinder(
    parent,
    material,
    x,
    y,
    z,
    top,
    bottom,
    length,
    sides = 18,
  ) {
    const shape = geometry(
      ["cylinder", top, bottom, length, sides].join(":"),
      () => new THREE.CylinderGeometry(top, bottom, length, sides),
    );
    return mesh(parent, shape, material, x, y, z);
  }

  function rod(parent, material, from, to, radius, sides = 10) {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const middle = start.clone().lerp(end, 0.5);
    const direction = end.sub(start);
    const item = cylinder(
      parent,
      material,
      middle.x,
      middle.y,
      middle.z,
      radius,
      radius,
      direction.length(),
      sides,
    );
    item.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize(),
    );
    return item;
  }

  function plane(parent, material, x, y, z, w, h) {
    const shape = geometry(
      ["plane", w, h].join(":"),
      () => new THREE.PlaneGeometry(w, h),
    );
    return mesh(parent, shape, material, x, y, z);
  }

  const sphere = geometry("sphere", () => new THREE.SphereGeometry(1, 10, 7));
  function ellipsoid(parent, material, position, size) {
    const object = mesh(parent, sphere, material, ...position);
    object.scale.set(...size);
    return object;
  }

  function castFrom(parent) {
    parent.traverse((child) => {
      if (child.material?.isMeshStandardMaterial) child.castShadow = true;
    });
  }

  const hitMaterial = basic({ visible: false });
  function hitArea(parent, id, position, size) {
    const shape = geometry(
      "hit:" + size.join(":"),
      () => new THREE.BoxGeometry(...size),
    );
    const proxy = mesh(parent, shape, hitMaterial, ...position);
    proxy.userData.id = id;
    hotspots.push(proxy);
  }

  function interactive(parent, id, position, focus, label) {
    const item = group(parent, ...position);
    objects[id] = {
      item,
      baseY: position[1],
      focus: new THREE.Vector3(...focus),
      label: new THREE.Vector3(...label),
      materials: [],
    };
    return item;
  }

  const root = group(scene);
  const shelfDrop = group(root);
  const deskDrop = group(root);
  const mailboxDrop = group(root);
  const lampDrop = group(deskDrop);
  const drops = [shelfDrop, deskDrop, mailboxDrop, lampDrop];
  const shadowMap = softDiscTexture();
  const platformShadow = basic({
    map: shadowMap,
    color: "#675685",
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  const contactShadow = basic({
    map: shadowMap,
    color: "#332941",
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const lampPool = basic({
    map: shadowMap,
    color: lampColor,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  function flat(parent, material, x, y, z, w, d) {
    const item = plane(parent, material, x, y, z, w, d);
    item.rotation.x = -Math.PI / 2;
    return item;
  }

  // Cutaway shell and floor inlays.
  flat(root, platformShadow, 0.3, -0.51, 0.38, 14.3, 13.8);
  box(root, "floorEdge", 0, -0.255, 0, 10.62, 0.49, 10.62, 0.15);
  box(root, "floor", 0, -0.048, 0, 10.64, 0.096, 10.64, 0.045);
  for (let row = 0; row < 13; row++) {
    const z = -4.77 + row * 0.78;
    box(root, "floorLine", 0, 0.001, z, 10.34, 0.005, 0.013, 0.002);
    if (row < 12) {
      for (const x of [-3.4, -0.25, 2.9]) {
        box(
          root,
          "floorLine",
          x + (row % 2) * 0.69,
          0.002,
          z + 0.39,
          0.012,
          0.005,
          0.78,
          0.002,
        );
      }
    }
  }
  box(root, "leftWall", -5.1, 3, 0, 0.4, 6, 10.6, 0.09);
  box(root, "backWall", 0.03, 3, -5.1, 10.54, 6, 0.4, 0.09);
  box(root, "trim", -5.1, 5.96, 0, 0.42, 0.12, 10.64, 0.05);
  box(root, "trim", 0.03, 5.96, -5.1, 10.56, 0.12, 0.42, 0.05);
  box(root, "wood", -4.88, 0.075, 0.1, 0.085, 0.12, 10, 0.035);
  box(root, "wood", 0.12, 0.075, -4.88, 10.02, 0.12, 0.085, 0.035);

  // Window on the left wall and a diagram above the desk.
  const windowFrame = group(root, -4.88, 3.87, -1.25);
  windowFrame.rotation.y = Math.PI / 2;
  box(windowFrame, "woodDark", 0, 0, 0.01, 2.65, 2.18, 0.19, 0.1);
  box(windowFrame, "wood", 0, 0, 0.104, 2.55, 2.08, 0.14, 0.07);
  const daySky = basic({ map: skyTexture(false) });
  const nightSky = basic({
    map: skyTexture(true),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  plane(windowFrame, daySky, 0, 0, 0.176, 2.34, 1.86);
  plane(windowFrame, nightSky, 0, 0, 0.18, 2.34, 1.86);
  const cloud = basic({
    map: cloudTexture(),
    opacity: 1,
    transparent: true,
    depthWrite: false,
  });
  const clouds = [
    plane(windowFrame, cloud, -0.5, 0.43, 0.187, 0.7, 0.26),
    plane(windowFrame, cloud, 0.4, 0.11, 0.188, 0.53, 0.19),
  ];
  box(windowFrame, "wood", 0, 0, 0.204, 0.063, 1.97, 0.057, 0.026);
  box(windowFrame, "wood", 0, -0.09, 0.206, 2.43, 0.064, 0.057, 0.026);
  box(windowFrame, "cream", 0, -1.04, 0.15, 2.78, 0.13, 0.36, 0.055);

  const starPositions = new Float32Array(90);
  const starPhases = new Float32Array(30);
  for (let i = 0; i < 30; i++) {
    starPositions.set(
      [noise(i * 3) * 2.2 - 1.1, noise(i * 3 + 1) * 1.14 - 0.27, 0.185],
      i * 3,
    );
    starPhases[i] = noise(i * 3 + 2);
  }
  const starGeometry = geometry("stars", () =>
    new THREE.BufferGeometry()
      .setAttribute("position", new THREE.BufferAttribute(starPositions, 3))
      .setAttribute("phase", new THREE.BufferAttribute(starPhases, 1)),
  );
  const starMaterial = register(
    new THREE.ShaderMaterial({
      uniforms: {
        night: { value: 0 },
        time: { value: 0 },
        density: { value: 1 },
      },
      vertexShader: [
        "attribute float phase; uniform float time; uniform float density; varying float glow;",
        "void main() {",
        "  glow = 0.52 + 0.43 * sin(time * (1.2 + phase) + phase * 6.28);",
        "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
        "  gl_PointSize = density * (1.4 + 1.8 * glow);",
        "}",
      ].join("\n"),
      fragmentShader: [
        "uniform float night; varying float glow;",
        "void main() {",
        "  float alpha = 1.0 - smoothstep(0.15, 0.5, length(gl_PointCoord - 0.5));",
        "  gl_FragColor = vec4(0.91, 0.88, 1.0, alpha * glow * night);",
        "}",
      ].join("\n"),
      transparent: true,
      depthWrite: false,
    }),
  );
  const stars = new THREE.Points(starGeometry, starMaterial);
  windowFrame.add(stars);

  const art = group(root, 0.47, 4.53, -4.88);
  box(art, "woodDark", 0, 0, 0.015, 2.1, 1.63, 0.15);
  const print = basic({ map: wallArtTexture() });
  plane(art, print, 0, 0, 0.094, 1.89, 1.41);

  const cord = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-4.55, 5.65, -4.69),
    new THREE.Vector3(0.0, 5.11, -4.66),
    new THREE.Vector3(4.61, 5.62, -4.69),
  );
  mesh(
    root,
    geometry(
      "fairy-cord",
      () => new THREE.TubeGeometry(cord, 32, 0.019, 5, false),
    ),
    "woodDark",
    0,
    0,
    0,
  );
  const fairyLights = Array.from({ length: 14 }, (_, i) => {
    const point = cord.getPoint(0.033 + i * 0.072);
    cylinder(
      root,
      "brass",
      point.x,
      point.y - 0.047,
      point.z,
      0.028,
      0.028,
      0.1,
      8,
    );
    const material = register(
      new THREE.MeshStandardMaterial({
        color: "#efca9f",
        emissive: lampColor,
        emissiveIntensity: 0,
        roughness: 0.57,
      }),
    );
    ellipsoid(
      root,
      material,
      [point.x, point.y - 0.108, point.z],
      [0.072, 0.09, 0.058],
    );
    return material;
  });

  box(root, "rug", 0.35, 0.037, -0.46, 5.58, 0.074, 4.64, 0.037);
  for (const x of [-2.15, 2.85])
    box(root, "stitching", x, 0.075, -0.46, 0.034, 0.008, 4.1, 0.004);
  for (const z of [-2.51, 1.59])
    box(root, "stitching", 0.35, 0.075, z, 5.04, 0.008, 0.034, 0.004);

  // Workbench and Fusion Flow monitor.
  const desk = group(deskDrop, 0.4, 0, -4.08);
  flat(root, contactShadow, 0.42, 0.081, -3.72, 4.84, 2.9);
  box(desk, "woodDark", 0, 1.48, 0, 3.27, 0.22, 1.49);
  box(desk, "wood", 0, 1.6, 0, 3.4, 0.16, 1.6, 0.08);
  for (const x of [-1.43, 1.43]) {
    for (const z of [-0.61, 0.61])
      box(desk, "woodDark", x, 0.73, z, 0.205, 1.46, 0.235, 0.07);
  }
  box(desk, "wood", -1.04, 1.35, 0.57, 0.81, 0.22, 0.33, 0.075);
  box(desk, "brass", -1.04, 1.36, 0.745, 0.24, 0.043, 0.036, 0.018);

  const monitor = interactive(
    desk,
    "projects",
    [-0.03, 1.68, -0.2],
    [0.38, 2.29, -4.09],
    [0, 1.98, 0.1],
  );
  box(monitor, "frame", 0, 0.04, 0.12, 0.67, 0.084, 0.39, 0.04);
  box(monitor, "ink", 0, 0.198, 0.02, 0.165, 0.31, 0.16);
  box(monitor, "ink", 0, 0.8, 0, 1.94, 1.13, 0.13, 0.067);
  box(monitor, "frame", 0, 0.8, 0.067, 1.9, 1.085, 0.048, 0.024);
  const screen = basic({ color: "#1e2238" });
  plane(monitor, screen, 0, 0.808, 0.093, 1.8, 0.977);
  const display = basic({
    map: monitorTexture(),
    color: "#e1eff6",
    transparent: true,
    depthWrite: false,
  });
  plane(monitor, display, 0, 0.808, 0.096, 1.8, 0.977);
  const cursor = plane(
    monitor,
    basic({ color: glowColor }),
    -0.455,
    0.405,
    0.098,
    0.009,
    0.036,
  );
  hitArea(monitor, "projects", [0, 0.79, 0.055], [2.02, 1.2, 0.22]);
  hitArea(monitor, "projects", [0, 0.16, 0.1], [0.68, 0.33, 0.48]);

  box(desk, "frame", -0.1, 1.721, 0.47, 1.37, 0.082, 0.42, 0.04);
  flat(
    desk,
    basic({ map: keyboardTexture(), transparent: true }),
    -0.1,
    1.764,
    0.47,
    1.3,
    0.35,
  );
  const mug = group(desk, 0.81, 1.68, 0.49);
  cylinder(mug, "coral", 0, 0.144, 0, 0.155, 0.13, 0.286);
  cylinder(mug, "soil", 0, 0.285, 0, 0.121, 0.121, 0.015);
  const mugHandle = geometry(
    "mug-handle",
    () => new THREE.TorusGeometry(0.084, 0.028, 8, 13),
  );
  mesh(mug, mugHandle, "coral", 0.17, 0.153, 0);
  const notes = group(desk, -1.17, 1.68, 0.38);
  notes.rotation.y = 0.13;
  box(notes, "lavender", 0, 0.043, 0, 0.58, 0.086, 0.42, 0.036);
  box(notes, "cream", -0.035, 0.096, 0.008, 0.54, 0.06, 0.37, 0.027);
  box(notes, "blueGray", -0.033, 0.126, -0.014, 0.56, 0.035, 0.4, 0.016);
  box(
    notes,
    "brass",
    0.004,
    0.154,
    -0.015,
    0.02,
    0.022,
    0.38,
    0.01,
  ).rotation.y = -0.65;
  flat(desk, lampPool, 1.01, 1.69, 0.02, 1.6, 1.52);

  const lamp = interactive(
    lampDrop,
    "lamp",
    [1.67, 1.68, -4.29],
    [1.65, 2.43, -4.22],
    [-0.21, 1.6, 0.23],
  );
  cylinder(lamp, "brass", 0, 0.05, 0, 0.225, 0.26, 0.1);
  const lowerJoint = [0.09, 0.58, -0.08];
  const upperJoint = [-0.15, 0.96, 0.12];
  rod(lamp, "woodDark", [0, 0.1, 0], lowerJoint, 0.044);
  rod(lamp, "brass", lowerJoint, upperJoint, 0.035);
  for (const joint of [lowerJoint, upperJoint])
    ellipsoid(lamp, "brass", joint, [0.08, 0.08, 0.08]);
  const shade = group(lamp, -0.24, 0.89, 0.23);
  shade.rotation.z = -0.45;
  shade.rotation.x = -0.28;
  cylinder(shade, "shade", 0, 0, 0, 0.115, 0.245, 0.28, 22);
  cylinder(shade, "brass", 0, -0.14, 0, 0.25, 0.25, 0.042, 22);
  const bulb = register(
    new THREE.MeshStandardMaterial({
      color: "#f8ddad",
      emissive: lampColor,
      emissiveIntensity: 0,
      roughness: 0.39,
    }),
  );
  ellipsoid(shade, bulb, [0, -0.166, 0], [0.158, 0.063, 0.158]);
  hitArea(lamp, "lamp", [-0.2, 0.87, 0.2], [0.6, 0.49, 0.56]);
  hitArea(lamp, "lamp", [0, 0.32, -0.018], [0.52, 0.65, 0.51]);

  const chair = group(root, 0.22, 0.075, -1.92);
  chair.rotation.y = -0.19;
  flat(root, contactShadow, 0.28, 0.082, -1.93, 2.2, 2.06);
  cylinder(chair, "frame", 0, 0.31, 0, 0.073, 0.099, 0.49);
  for (let i = 0; i < 5; i++) {
    const side = group(chair, 0, 0.13, 0);
    side.rotation.y = (i * tau) / 5;
    box(side, "frame", 0, 0, 0.25, 0.11, 0.1, 0.58, 0.05);
    box(side, "ink", 0, -0.067, 0.49, 0.15, 0.13, 0.17, 0.06);
  }
  box(chair, "woodDark", 0, 0.64, 0, 1.18, 0.14, 1.06, 0.07);
  box(chair, "wood", 0, 0.76, -0.02, 1.17, 0.17, 1.04, 0.08);
  box(chair, "frame", 0, 0.97, 0.47, 0.16, 0.65, 0.14).rotation.x = 0.19;
  box(chair, "woodDark", 0, 1.32, 0.52, 1.14, 0.62, 0.17).rotation.x = 0.19;
  box(chair, "mint", 0, 1.32, 0.432, 1.07, 0.57, 0.12, 0.06).rotation.x = 0.19;

  // Books and a small clock against the left wall.
  const shelf = interactive(
    shelfDrop,
    "about",
    [-4.34, 0, 2.98],
    [-4.01, 2.33, 2.98],
    [0, 4.7, 0.35],
  );
  shelf.rotation.y = Math.PI / 2;
  flat(root, contactShadow, -4.16, 0.011, 3.04, 2.05, 3.07);
  box(shelf, "blueShadow", 0, 2.013, -0.41, 2.24, 3.83, 0.13, 0.06);
  for (const x of [-1.11, 1.11]) {
    box(shelf, "blueGray", x, 2.0, 0, 0.2, 3.9, 1.03, 0.08);
    box(shelf, "woodDark", x, 0.15, 0.09, 0.21, 0.3, 0.65);
  }
  for (const y of [0.47, 1.34, 2.2, 3.05])
    box(shelf, "blueGray", 0, y, 0, 2.35, 0.14, 1.03);
  box(shelf, "wood", 0, 3.935, 0.012, 2.46, 0.17, 1.08, 0.08);

  const bookColors = ["lavender", "cream", "blueGray", "mint", "coral"];
  for (let row = 0; row < 4; row++) {
    let x = -0.85 + 0.06 * (row % 2);
    const y = [0.54, 1.41, 2.27, 3.12][row];
    for (let i = 0; i < (row % 2 ? 5 : 6); i++) {
      const width = 0.18 + noise(row * 11 + i) * 0.12;
      const height = 0.56 + noise(row * 9 + i + 40) * 0.2;
      const book = group(shelf, x + width / 2, y + height / 2, 0.19);
      if (i === 3 && row % 2 === 1) book.rotation.z = 0.21;
      box(
        book,
        bookColors[(row + i) % bookColors.length],
        0,
        0,
        0,
        width,
        height,
        0.38,
        0.03,
      );
      box(
        book,
        "cream",
        0,
        height * 0.25,
        0.194,
        width * 0.56,
        0.026,
        0.012,
        0.006,
      );
      x += width + (i === 3 && row % 2 === 1 ? 0.13 : 0.024);
    }
  }
  box(shelf, "lavender", 0.61, 1.456, 0.16, 0.55, 0.08, 0.46, 0.04);
  box(shelf, "cream", 0.58, 1.527, 0.18, 0.53, 0.068, 0.42, 0.03);

  const clock = group(shelf, -0.55, 4.285, 0.12);
  cylinder(clock, "woodDark", 0, 0, 0.007, 0.245, 0.245, 0.105).rotation.x =
    Math.PI / 2;
  cylinder(clock, "cream", 0, 0, 0.069, 0.201, 0.201, 0.032).rotation.x =
    Math.PI / 2;
  box(clock, "ink", 0.039, 0.04, 0.091, 0.093, 0.018, 0.016, 0.008).rotation.z =
    0.58;
  box(
    clock,
    "ink",
    0.005,
    -0.044,
    0.093,
    0.014,
    0.096,
    0.014,
    0.007,
  ).rotation.z = 0.29;
  cylinder(shelf, "cream", 0.62, 4.13, 0.1, 0.16, 0.12, 0.22);
  for (let i = 0; i < 5; i++) {
    const angle = (i * tau) / 5;
    const leaf = ellipsoid(
      shelf,
      "leaves",
      [0.62 + Math.cos(angle) * 0.1, 4.3, 0.1 + Math.sin(angle) * 0.1],
      [0.075, 0.15, 0.047],
    );
    leaf.rotation.set(0, -angle, 0.53);
  }
  hitArea(shelf, "about", [0, 2.16, 0], [2.52, 4.35, 1.13]);

  // Wall-mounted mailbox and its hinged flag.
  const mailbox = interactive(
    mailboxDrop,
    "contact",
    [3.63, 2.79, -4.52],
    [3.63, 2.89, -4.45],
    [0, 0.9, 0.37],
  );
  box(mailbox, "woodDark", 0, -0.355, -0.14, 0.86, 0.13, 0.71, 0.055);
  mesh(
    mailbox,
    geometry("mailbox-body", () => curvedMailGeometry(0.81, 0.62, 0.81, 0.045)),
    "blueGray",
    0,
    0,
    0,
  );
  mesh(
    mailbox,
    geometry("mailbox-seam", () =>
      curvedMailGeometry(0.746, 0.57, 0.04, 0.017),
    ),
    "blueShadow",
    0,
    0,
    0.436,
  );
  mesh(
    mailbox,
    geometry("mailbox-door", () =>
      curvedMailGeometry(0.69, 0.516, 0.038, 0.014),
    ),
    "blueGray",
    0,
    0,
    0.463,
  );
  box(mailbox, "ink", 0, 0.056, 0.491, 0.472, 0.054, 0.037, 0.017);
  box(
    mailbox,
    "cream",
    -0.02,
    -0.034,
    0.525,
    0.276,
    0.147,
    0.038,
    0.018,
  ).rotation.z = -0.15;
  box(
    mailbox,
    "woodDark",
    -0.022,
    -0.01,
    0.546,
    0.154,
    0.013,
    0.017,
    0.007,
  ).rotation.z = -0.15;
  const flag = group(mailbox, 0.46, -0.1, 0.085);
  box(flag, "purple", 0, 0, -0.129, 0.05, 0.048, 0.324, 0.022);
  box(flag, "purple", 0, 0.077, -0.27, 0.055, 0.17, 0.17, 0.026);
  hitArea(mailbox, "contact", [0.04, 0, 0.03], [1.05, 0.79, 1.02]);

  // Stems and seven broad leaves.
  const plant = group(root, 4.02, 0, -2.91);
  flat(root, contactShadow, 4.04, 0.012, -2.89, 1.68, 1.51);
  cylinder(plant, "coral", 0, 0.331, 0, 0.355, 0.255, 0.66);
  cylinder(plant, "coral", 0, 0.605, 0, 0.387, 0.387, 0.139);
  cylinder(plant, "soil", 0, 0.673, 0, 0.34, 0.34, 0.022);
  const foliage = [
    [-0.3, 1.09, -0.11, 0.89],
    [0.33, 1.23, 0.08, -0.65],
    [-0.12, 1.56, 0.03, 0.25],
    [0.14, 1.03, 0.28, -0.56],
    [0.11, 1.44, -0.23, -0.28],
    [-0.33, 1.23, 0.17, 0.76],
    [0.04, 1.72, -0.04, -0.18],
  ].map(([x, y, z, tilt], i) => {
    rod(plant, "stem", [x * 0.2, 0.67, z * 0.2], [x, y, z], 0.025, 7);
    const leaf = ellipsoid(
      plant,
      i % 2 ? "leavesDark" : "leaves",
      [x, y, z],
      [0.18, 0.353, 0.068],
    );
    leaf.rotation.set(z * 2.1, i * 0.43, tilt);
    return { leaf, tilt };
  });

  // Particles share one geometry, one draw call and a soft sprite.
  const dustSeeds = Array.from({ length: 40 }, (_, i) => [
    noise(i + 101),
    noise(i + 141),
    noise(i + 181),
  ]);
  const dustPositions = new Float32Array(120);
  const dustAttribute = new THREE.BufferAttribute(dustPositions, 3).setUsage(
    THREE.DynamicDrawUsage,
  );
  const dustGeometry = geometry("dust", () =>
    new THREE.BufferGeometry().setAttribute("position", dustAttribute),
  );
  const dustMaterial = register(
    new THREE.PointsMaterial({
      map: shadowMap,
      size: 2.5,
      sizeAttenuation: false,
      color: "#ffffff",
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    }),
  );
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  dust.frustumCulled = false;
  root.add(dust);

  const hemi = new THREE.HemisphereLight("#fcf6ff", "#a5a1ca", 1.15);
  const ambient = new THREE.AmbientLight("#fef7ef", 0.25);
  const keyLight = new THREE.DirectionalLight("#fff3e5", 1.7);
  keyLight.position.set(8, 14, 6);
  keyLight.target.position.set(0, 0.6, -1);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.setScalar(mobile ? 512 : 1024);
  Object.assign(keyLight.shadow.camera, {
    left: -8,
    right: 8,
    top: 8,
    bottom: -8,
    near: 0.5,
    far: 30,
  });
  keyLight.shadow.camera.updateProjectionMatrix();
  keyLight.shadow.normalBias = 0.035;
  keyLight.shadow.bias = -0.0003;
  const lamplight = new THREE.PointLight(lampColor, 0, 9, 2);
  place(lamp, lamplight, -0.27, 0.66, 0.27);
  const monitorLight = new THREE.PointLight(glowColor, 1, 3, 2);
  place(monitor, monitorLight, 0, 0.82, 0.23);
  scene.add(hemi, ambient, keyLight, keyLight.target);

  for (const object of [desk, lamp, shelf, mailbox, chair, plant])
    castFrom(object);
  const highlight = new THREE.Color("#b3a2ff");
  for (const object of Object.values(objects)) {
    const copies = new Map();
    object.item.traverse((part) => {
      const base = part.material;
      const name = base?.userData.themeColor;
      if (!name) return;
      if (!copies.has(base)) {
        const result = register(base.clone());
        result.emissive.copy(highlight);
        copies.set(base, result);
        interactiveMaterials.push([result, base]);
      }
      part.material = copies.get(base);
    });
    object.materials = [...copies.values()];
  }
  const daySkyLight = new THREE.Color("#fcf6ff");
  const nightSkyLight = new THREE.Color("#bac8ff");
  const dayKey = new THREE.Color("#fff3e5");
  const nightKey = new THREE.Color("#b2beff");
  const dayScreen = new THREE.Color("#1e2238");
  const nightScreen = new THREE.Color("#151b30");
  const dayDust = new THREE.Color("#ffffff");
  const nightDust = new THREE.Color("#ffc873");

  return {
    hotspots,
    objects,
    light(night) {
      const lerp = THREE.MathUtils.lerp;
      for (const entry of Object.values(colors))
        entry.material.color.lerpColors(entry.day, entry.night, night);
      for (const [material, base] of interactiveMaterials)
        material.color.copy(base.color);
      hemi.color.lerpColors(daySkyLight, nightSkyLight, night);
      hemi.intensity = lerp(1.24, 0.68, night);
      keyLight.color.lerpColors(dayKey, nightKey, night);
      keyLight.intensity = lerp(1.78, 0.58, night);
      ambient.color.lerpColors(dayKey, nightSkyLight, night);
      ambient.intensity = lerp(0.25, 0.37, night);
      lamplight.intensity = 18 * night;
      bulb.emissiveIntensity = 2.5 * night;
      monitorLight.intensity = lerp(0.85, 3, night);
      lampPool.opacity = 0.42 * night;
      platformShadow.opacity = lerp(0.32, 0.47, night);
      screen.color.lerpColors(dayScreen, nightScreen, night);
      nightSky.opacity = night;
      cloud.opacity = 1 - night;
      dustMaterial.color.lerpColors(dayDust, nightDust, night);
    },
    pose(elapsed) {
      const rise = Math.min(1, elapsed / roomRiseDuration);
      const lift = 1 - (1 - rise) ** 3;
      root.position.y = -1.2 + lift * 1.2;
      root.scale.setScalar(0.92 + 0.08 * lift);
      for (const [i, drop] of drops.entries()) {
        const progress = THREE.MathUtils.clamp(
          (elapsed - roomRiseDuration - i * dropStagger) / dropDuration,
          0,
          1,
        );
        drop.position.y = 1.5 * (1 - backOut(progress));
      }
      // The lamp drops from the same height in world space while its desk also moves.
      lampDrop.position.y -= deskDrop.position.y;
    },
    hover(id, amount, night, reduced) {
      const object = objects[id];
      object.item.position.y = object.baseY + (reduced ? 0 : 0.15 * amount);
      for (const material of object.materials)
        material.emissiveIntensity =
          THREE.MathUtils.lerp(0.16, 0.22, night) * amount;
      if (id === "contact")
        flag.rotation.x = THREE.MathUtils.degToRad(70) * (reduced ? 0 : amount);
    },
    press(amount) {
      shade.position.y = 0.89 - 0.05 * amount;
    },
    ambient(time, night, reduced, settled, density) {
      const motion = reduced ? 0 : time;
      if (settled)
        root.position.y = reduced ? 0 : 0.06 * Math.sin((tau * motion) / 6);
      foliage.forEach(({ leaf, tilt }, i) => {
        leaf.rotation.z =
          tilt +
          (reduced ? 0 : 0.05 * Math.sin((tau * motion) / 3.4 + i * 0.58));
      });
      cursor.visible = reduced || Math.floor(motion / 0.53) % 2 === 0;
      clouds[0].position.x =
        -0.34 + 0.44 * Math.sin((tau * motion) / 40 + 0.28);
      clouds[1].position.x = 0.35 + 0.5 * Math.sin((tau * motion) / 40 + 2.1);
      clouds.forEach((item) => {
        item.visible = night < 0.999;
      });
      stars.visible = night > 0.001;
      starMaterial.uniforms.time.value = motion;
      starMaterial.uniforms.night.value = night;
      starMaterial.uniforms.density.value = density;
      fairyLights.forEach((material, i) => {
        const phase =
          tau * (motion / (2 + noise(i + 19) * 1.5) + noise(i + 33));
        material.emissiveIntensity =
          night * (reduced ? 1.15 : 1.3 + 0.5 * Math.sin(phase));
      });
      dust.visible = !reduced;
      if (!reduced) {
        dustSeeds.forEach(([x, y, z], i) => {
          dustPositions[i * 3] =
            x * 8.9 - 4.45 + 0.21 * Math.sin(motion * 0.28 + i);
          dustPositions[i * 3 + 1] =
            0.55 + ((y + (motion * 0.25) / 5.0) % 1) * 5.0;
          dustPositions[i * 3 + 2] =
            z * 8.7 - 4.6 + 0.17 * Math.cos(motion * 0.19 + i * 0.6);
        });
        dustAttribute.needsUpdate = true;
      }
    },
    dispose() {
      keyLight.shadow.dispose();
      geometries.forEach((item) => item.dispose());
      materials.forEach((item) => item.dispose());
      textures.forEach((item) => item.dispose());
    },
  };
}
