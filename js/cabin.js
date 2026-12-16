
import * as THREE from
'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

// ACTROS L PROCABIN BIGSPACE
// Geometriya uchun metr birliklari

export function createCabin(scene) {

  const group = new THREE.Group();
  group.name = "ACTROS_BIGSPACE_CABIN";

  // Ranglar
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8e8e8,
    roughness: 0.38,
    metalness: 0.12
  });

  // Kabina uchun kesim nuqtalari:
  // x = kenglik, y = balandlik, z = uzunlik

  const sections = [
    { y: 0.00, width: 1.18, zFront: 0.65, zRear: -1.15 },
    { y: 0.35, width: 1.22, zFront: 0.67, zRear: -1.15 },
    { y: 1.00, width: 1.25, zFront: 0.52, zRear: -1.15 },
    { y: 1.60, width: 1.25, zFront: 0.32, zRear: -1.15 },
    { y: 1.95, width: 1.24, zFront: 0.20, zRear: -1.13 }
  ];

  const vertices = [];
  const indices = [];

  for (const s of sections) {
    const x = s.width;
    vertices.push(
      -x, s.y, s.zFront,
       x, s.y, s.zFront,
       x, s.y, s.zRear,
      -x, s.y, s.zRear
    );
  }

  for (let i = 0; i < sections.length - 1; i++) {
    const a = i * 4;
    const b = a + 4;

    for (let j = 0; j < 4; j++) {
      const n = (j + 1) % 4;
      indices.push(
        a+j, a+n, b+n,
        a+j, b+n, b+j
      );
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3)
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const cabin = new THREE.Mesh(
    geometry,
    bodyMaterial
  );

  group.add(cabin);
  scene.add(group);

  return group;
}
