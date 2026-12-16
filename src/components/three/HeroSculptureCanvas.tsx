"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export interface HeroScrollState {
  progress: number;
}

export interface HeroPointerState {
  x: number;
  y: number;
}

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Generates a continuous folded liquid-metal ribbon BufferGeometry
 * with an elliptical cross-section and organic 3D twist.
 */
function createFoldedRibbonGeometry(): THREE.BufferGeometry {
  const tubularSegments = 220;
  const radialSegments = 28;
  const ribbonWidth = 0.34;
  const ribbonThickness = 0.065;

  const curvePoints: THREE.Vector3[] = [];
  const totalSamples = 120;
  for (let i = 0; i < totalSamples; i++) {
    const t = (i / totalSamples) * Math.PI * 2;
    const x = Math.sin(t) * 1.05 + Math.sin(t * 2) * 0.38;
    const y = Math.cos(t * 2) * 0.62 + Math.sin(t * 3) * 0.22;
    const z = Math.cos(t) * 0.85 - Math.sin(t * 2) * 0.32;
    curvePoints.push(new THREE.Vector3(x, y, z));
  }

  const curve = new THREE.CatmullRomCurve3(curvePoints, true, "centripetal");
  const frames = curve.computeFrenetFrames(tubularSegments, true);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    const point = curve.getPointAt(u % 1);
    const normal = frames.normals[i];
    const binormal = frames.binormals[i];

    // Progressive twist along the closed ribbon creates sculptural folds
    const twistAngle = u * Math.PI * 3;
    const cosT = Math.cos(twistAngle);
    const sinT = Math.sin(twistAngle);

    const twistedNormal = new THREE.Vector3()
      .addScaledVector(normal, cosT)
      .addScaledVector(binormal, sinT);
    const twistedBinormal = new THREE.Vector3()
      .addScaledVector(normal, -sinT)
      .addScaledVector(binormal, cosT);

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const cx = Math.cos(v) * ribbonWidth;
      const cy = Math.sin(v) * ribbonThickness;

      const vx = point.x + twistedNormal.x * cx + twistedBinormal.x * cy;
      const vy = point.y + twistedNormal.y * cx + twistedBinormal.y * cy;
      const vz = point.z + twistedNormal.z * cx + twistedBinormal.z * cy;

      positions.push(vx, vy, vz);
      uvs.push(u, j / radialSegments);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

function LiquidChromeSculpture({
  modelUrl,
  scrollRef,
  pointerRef,
  isCompactViewport,
}: {
  modelUrl: string | null;
  scrollRef: React.RefObject<HeroScrollState>;
  pointerRef: React.RefObject<HeroPointerState>;
  isCompactViewport: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const { camera, invalidate } = useThree();

  const ribbonGeometry = useMemo(() => createFoldedRibbonGeometry(), []);
  const accentCoreGeometry = useMemo(
    () => new THREE.TorusKnotGeometry(0.46, 0.045, 160, 24, 2, 3),
    []
  );

  useEffect(() => {
    return () => {
      ribbonGeometry.dispose();
      accentCoreGeometry.dispose();
    };
  }, [ribbonGeometry, accentCoreGeometry]);

  // Smoothed state stored in refs to avoid React re-renders
  const smooth = useRef({
    scroll: 0,
    px: 0,
    py: 0,
  });

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;

    const targetScroll = scrollRef.current?.progress ?? 0;
    const targetPx = isCompactViewport ? 0 : pointerRef.current?.x ?? 0;
    const targetPy = isCompactViewport ? 0 : pointerRef.current?.y ?? 0;

    smooth.current.scroll = THREE.MathUtils.lerp(
      smooth.current.scroll,
      targetScroll,
      0.08
    );
    smooth.current.px = THREE.MathUtils.lerp(smooth.current.px, targetPx, 0.07);
    smooth.current.py = THREE.MathUtils.lerp(smooth.current.py, targetPy, 0.07);

    const s = smooth.current.scroll;
    const px = smooth.current.px;
    const py = smooth.current.py;

    // Restrained sculptural rotation + scroll choreography
    group.rotation.y = 0.35 + s * 1.35 + px * 0.22;
    group.rotation.x = -0.18 + s * 0.45 + py * 0.14;
    group.rotation.z = s * 0.2;

    // Monumental background scale & right-of-center editorial balance on desktop
    const baseScale = isCompactViewport ? 0.96 : 1.28;
    const scale = baseScale * (1 + s * 0.08);
    group.scale.setScalar(scale);

    const baseX = isCompactViewport ? 0.22 : 0.88;
    group.position.x = baseX + s * 0.14;
    group.position.y = s * -0.22;

    // Subtle camera framing shift
    camera.position.z = THREE.MathUtils.lerp(4.6, 4.05, s);
    camera.position.x = px * 0.14;
    camera.position.y = -py * 0.1 + s * 0.12;
    camera.lookAt(isCompactViewport ? 0.1 : 0.25, 0, 0);

    // Subtle #168CFF rim light intensification on scroll
    if (rimLightRef.current) {
      rimLightRef.current.intensity = 1.1 + s * 0.75;
    }

    // Keep invalidating only while damped values are actively settling
    const isSettling =
      Math.abs(smooth.current.scroll - targetScroll) > 0.0006 ||
      Math.abs(smooth.current.px - targetPx) > 0.0006 ||
      Math.abs(smooth.current.py - targetPy) > 0.0006;

    if (isSettling) {
      invalidate();
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} color="#f5f5f0" />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.5}
        color="#f5f5f0"
      />
      <directionalLight
        ref={rimLightRef}
        position={[-4, 1.5, -3.5]}
        intensity={1.1}
        color="#168cff"
      />
      <pointLight position={[0, -3, 2]} intensity={0.45} color="#168cff" />

      {/* Procedural dark-studio HDR reflection rig (zero external HDR fetch) */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#050505"]} />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#f5f5f0"
          scale={[8, 2.5, 1]}
          position={[0, 4.5, 2]}
          rotation={[Math.PI / 2.4, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#ffffff"
          scale={[2, 6, 1]}
          position={[5, 1, 3]}
          rotation={[0, -Math.PI / 2.6, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.6}
          color="#168cff"
          scale={[4.5, 4.5, 1]}
          position={[-4.5, 0.5, -2.5]}
          rotation={[0, Math.PI / 2.2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.5}
          color="#1c2430"
          scale={[10, 4, 1]}
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      <group ref={groupRef}>
        {modelUrl ? (
          <GlbModel url={modelUrl} />
        ) : (
          <>
            <mesh geometry={ribbonGeometry}>
              <meshPhysicalMaterial
                color="#1c1f24"
                metalness={0.96}
                roughness={0.14}
                clearcoat={0.75}
                clearcoatRoughness={0.1}
                envMapIntensity={1.65}
              />
            </mesh>
            <mesh geometry={accentCoreGeometry}>
              <meshPhysicalMaterial
                color="#0e1116"
                metalness={0.92}
                roughness={0.22}
                clearcoat={0.5}
                envMapIntensity={1.35}
              />
            </mesh>
          </>
        )}
      </group>
    </>
  );
}

export interface HeroSculptureCanvasProps {
  modelUrl: string | null;
  scrollRef: React.RefObject<HeroScrollState>;
  pointerRef: React.RefObject<HeroPointerState>;
  invalidateRef: React.MutableRefObject<() => void>;
  isVisible: boolean;
  isCompactViewport: boolean;
  fallback: React.ReactNode;
}

function InvalidateBridge({
  invalidateRef,
}: {
  invalidateRef: React.MutableRefObject<() => void>;
}) {
  const { invalidate } = useThree();
  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    return () => {
      invalidateRef.current = () => {};
    };
  }, [invalidate, invalidateRef]);
  return null;
}

export function HeroSculptureCanvas({
  modelUrl,
  scrollRef,
  pointerRef,
  invalidateRef,
  isVisible,
  isCompactViewport,
  fallback,
}: HeroSculptureCanvasProps) {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        setWebglSupported(false);
      }
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <Canvas
          className="h-full w-full"
          dpr={isCompactViewport ? [1, 1.25] : [1, 1.75]}
          frameloop={isVisible ? "demand" : "never"}
          camera={{ position: [0, 0, 4.6], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          <InvalidateBridge invalidateRef={invalidateRef} />
          <LiquidChromeSculpture
            modelUrl={modelUrl}
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            isCompactViewport={isCompactViewport}
          />
        </Canvas>
      </Suspense>
    </WebGLErrorBoundary>
  );
}
