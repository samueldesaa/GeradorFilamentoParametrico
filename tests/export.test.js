import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { createTubeGeometry } from '../src/geometry/tube-mesh.js';
import { serializeBinarySTL } from '../src/export/stl.js';

const points = [{ x: -10, y: 0, z: 0 }, { x: 0, y: 10, z: 0 }, { x: 10, y: 0, z: 0 }];

describe('STL export', () => {
  it('adds a cap at each end of the filament geometry', () => {
    const geometry = createTubeGeometry(points, 1.75);
    const curve = new THREE.CatmullRomCurve3(points.map(({ x, y, z = 0 }) => new THREE.Vector3(x, y, z)), false, 'centripetal', 0.25);
    const tubularSegments = Math.max(64, Math.min(60000, Math.ceil(curve.getLength() * 1.5)));
    const openGeometry = new THREE.TubeGeometry(curve, tubularSegments, 1.75 / 2, 10, false);

    expect(geometry.getIndex().count - openGeometry.getIndex().count).toBe(2 * 10 * 3);
    expect(geometry.getAttribute('position').count - openGeometry.getAttribute('position').count).toBe(2);
    expect(geometry.getIndex().count - openGeometry.getIndex().count).toBe(2 * 10 * 3);

    geometry.dispose();
    openGeometry.dispose();
  });

  it('serializes a non-empty binary STL with both end caps', async () => {
    const geometry = createTubeGeometry(points, 1.75);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
    const openCurve = new THREE.CatmullRomCurve3(points.map(({ x, y, z = 0 }) => new THREE.Vector3(x, y, z)), false, 'centripetal', 0.25);
    const tubularSegments = Math.max(64, Math.min(60000, Math.ceil(openCurve.getLength() * 1.5)));
    const openGeometry = new THREE.TubeGeometry(openCurve, tubularSegments, 1.75 / 2, 10, false);
    const { blob, triangleCount } = serializeBinarySTL(mesh);
    const data = new DataView(await blob.arrayBuffer());
    const triangles = data.getUint32(80, true);
    expect(blob.type).toBe('model/stl');
    expect(triangleCount).toBe(triangles);
    expect(triangles).toBe(openGeometry.getIndex().count / 3 + 20);
    expect(blob.size).toBe(84 + 50 * triangles);
    geometry.computeBoundingBox();
    const bounds = geometry.boundingBox;
    expect(bounds.max.x - bounds.min.x).toBeGreaterThan(18);
    expect(bounds.max.x - bounds.min.x).toBeLessThan(25);
    geometry.dispose(); openGeometry.dispose(); mesh.material.dispose();
  });
});
