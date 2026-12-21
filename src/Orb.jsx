import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Orb() {
  const host = useRef(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 5.1;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(node.clientWidth, node.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    node.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.IcosahedronGeometry(1.25, 5);
    const material = new THREE.MeshPhysicalMaterial({
      color: '#a98768', metalness: 0.34, roughness: 0.24,
      clearcoat: 1, clearcoatRoughness: 0.18,
      wireframe: false
    });
    const core = new THREE.Mesh(geometry, material);
    group.add(core);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.34, 2),
      new THREE.MeshBasicMaterial({ color: '#675b4c', wireframe: true, transparent: true, opacity: 0.22 })
    );
    group.add(wire);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: '#9c7959', transparent: true, opacity: 0.62 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.006, 8, 180), ringMaterial);
    ring1.rotation.set(1.12, 0.2, 0.4);
    group.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.004, 8, 180), new THREE.MeshBasicMaterial({ color: '#777a63', transparent: true, opacity: 0.5 }));
    ring2.rotation.set(0.35, 1.18, -0.5);
    group.add(ring2);

    scene.add(new THREE.AmbientLight('#fff1dc', 1.5));
    const key = new THREE.DirectionalLight('#fff8eb', 3.2);
    key.position.set(3, 4, 5); scene.add(key);
    const fill = new THREE.PointLight('#8b9a82', 18, 10);
    fill.position.set(-3, -2, 2); scene.add(fill);

    let pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
    const onMove = (e) => {
      const r = node.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - .5) * 0.7;
      target.y = ((e.clientY - r.top) / r.height - .5) * 0.7;
    };
    node.addEventListener('pointermove', onMove);
    let frame;
    const clock = new THREE.Clock();
    const render = () => {
      const t = clock.getElapsedTime();
      pointer.x += (target.x - pointer.x) * .035;
      pointer.y += (target.y - pointer.y) * .035;
      group.rotation.y = t * .12 + pointer.x;
      group.rotation.x = Math.sin(t * .22) * .08 + pointer.y;
      ring1.rotation.z = t * .055;
      ring2.rotation.y = -t * .07;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    render();

    const resize = () => {
      if (!node) return;
      const w = node.clientWidth, h = node.clientHeight;
      camera.aspect = w / h; camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      node.removeEventListener('pointermove', onMove);
      geometry.dispose(); material.dispose(); wire.geometry.dispose(); wire.material.dispose();
      ring1.geometry.dispose(); ringMaterial.dispose(); ring2.geometry.dispose(); ring2.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === node) node.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="orb-stage" ref={host} aria-label="Interactive abstract 3D sculpture" />;
}
