import * as THREE from 'three';
import { FILAMENT_DIAMETER_MM } from './paths.js';

function closeTubeEnds(geometry, curve, tubularSegments, radialSegments) {
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const uv = geometry.getAttribute('uv');
  const oldIndex = geometry.getIndex();
  const startCenter = curve.getPointAt(0);
  const endCenter = curve.getPointAt(1);
  const startTangent = curve.getTangentAt(0).normalize().negate();
  const endTangent = curve.getTangentAt(1).normalize();
  const centers = [startCenter, endCenter];
  const tangents = [startTangent, endTangent];
  const positions = Array.from(position.array);
  const normals = Array.from(normal.array);
  const uvs = Array.from(uv.array);
  const centerIndices = [];
  const row = cap => cap === 0 ? 0 : tubularSegments * (radialSegments + 1);

  for (const center of centers) {
    centerIndices.push(positions.length / 3);
    positions.push(center.x, center.y, center.z);
    const cap = center === startCenter ? 0 : 1;
    const outward = tangents[cap];
    normals.push(outward.x, outward.y, outward.z);
    uvs.push(0.5, 0.5);
  }

  const indices = Array.from(oldIndex.array);
  for (let cap = 0; cap < 2; cap++) {
    const ringStart = row(cap);
    const centerIndex = centerIndices[cap];
    const outward = tangents[cap];
    const center = centers[cap];
    for (let i = 0; i < radialSegments; i++) {
      const aIndex = ringStart + i;
      const bIndex = ringStart + i + 1;
      const a = new THREE.Vector3().fromBufferAttribute(position, aIndex).sub(center);
      const b = new THREE.Vector3().fromBufferAttribute(position, bIndex).sub(center);
      const winding = new THREE.Vector3().crossVectors(a, b).dot(outward) >= 0;
      const capBIndex = i === radialSegments - 1 ? ringStart : bIndex;
      indices.push(centerIndex, winding ? aIndex : capBIndex, winding ? capBIndex : aIndex);
    }
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

export function createTubeGeometry(pathPoints, diameterMm = FILAMENT_DIAMETER_MM) {
  if (!Array.isArray(pathPoints) || pathPoints.length < 2) throw new Error('O caminho precisa de pelo menos dois pontos.');
  const vectors = pathPoints.map(({ x, y, z = 0 }) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(vectors, false, 'centripetal', 0.25);
  const length = curve.getLength();
  const tubularSegments = Math.max(64, Math.min(60000, Math.ceil(length * 1.5)));
  const radialSegments = 10;
  const geometry = new THREE.TubeGeometry(curve, tubularSegments, diameterMm / 2, radialSegments, false);
  return closeTubeEnds(geometry, curve, tubularSegments, radialSegments);
}
