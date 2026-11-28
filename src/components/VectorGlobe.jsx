import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/useLocalTime';

/**
 * A wireframe "embedding space" — nodes on a sphere, edges between near
 * neighbours, drawn in 2D with a real perspective projection. It drifts on
 * its own and turns as the page scrolls, so the hero has depth rather than a
 * flat field. No 3D library, no model file, ~150 nodes a frame.
 */

const COUNT = 168;
const LINK_DISTANCE = 0.42;

function build(seedCount) {
  const nodes = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < seedCount; i += 1) {
    const y = 1 - (i / (seedCount - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    nodes.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
      hot: i % 23 === 0,
    });
  }

  const links = [];
  for (let a = 0; a < nodes.length; a += 1) {
    for (let b = a + 1; b < nodes.length; b += 1) {
      const dx = nodes[a].x - nodes[b].x;
      const dy = nodes[a].y - nodes[b].y;
      const dz = nodes[a].z - nodes[b].z;
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < LINK_DISTANCE) links.push([a, b]);
    }
  }

  return { nodes, links };
}

export default function VectorGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Colours come from CSS so the diagram re-tints with the theme.
    const readPalette = () => {
      const styles = getComputedStyle(canvas);
      return {
        line: styles.getPropertyValue('--orb-line').trim() || '205, 247, 81',
        node: styles.getPropertyValue('--orb-node').trim() || '242, 240, 234',
      };
    };

    let palette = readPalette();

    const { nodes, links } = build(COUNT);
    const reduced = prefersReducedMotion();
    const scrollStart = window.scrollY;
    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const paint = (time) => {
      if (!width || !height) return;

      const radius = Math.min(width, height) * 0.42;
      const cx = width / 2;
      const cy = height / 2;
      const spin = reduced ? 0.6 : time * 0.00006 + (window.scrollY - scrollStart) * 0.0012;
      const tiltX = -0.32;
      const tiltZ = 0.18;

      const cosY = Math.cos(spin);
      const sinY = Math.sin(spin);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);

      const projected = nodes.map((node) => {
        // Y spin
        let x = node.x * cosY + node.z * sinY;
        let z = -node.x * sinY + node.z * cosY;
        let y = node.y;

        // X tilt
        const y1 = y * cosX - z * sinX;
        z = y * sinX + z * cosX;
        y = y1;

        // Z roll
        const x1 = x * cosZ - y * sinZ;
        y = x * sinZ + y * cosZ;
        x = x1;

        const perspective = 2.6 / (2.6 - z);
        return {
          x: cx + x * radius * perspective,
          y: cy + y * radius * perspective,
          z,
          scale: perspective,
          hot: node.hot,
        };
      });

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (const [a, b] of links) {
        const p = projected[a];
        const q = projected[b];
        const depth = (p.z + q.z) / 2;
        const alpha = Math.max(0.02, 0.16 + depth * 0.14);
        ctx.strokeStyle = `rgba(${palette.line}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }

      for (const point of projected) {
        const depth = (point.z + 1) / 2;
        const size = (point.hot ? 2.6 : 1.4) * point.scale;
        ctx.fillStyle = point.hot
          ? `rgba(${palette.line}, ${0.35 + depth * 0.55})`
          : `rgba(${palette.node}, ${0.06 + depth * 0.22})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time) => {
      if (!visible || document.hidden) {
        frame = requestAnimationFrame(loop);
        return;
      }
      paint(time);
      frame = requestAnimationFrame(loop);
    };

    resize();

    if (reduced) {
      paint(0);
    } else {
      frame = requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      if (reduced) paint(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas className="hero__orb" ref={canvasRef} aria-hidden="true" />;
}
