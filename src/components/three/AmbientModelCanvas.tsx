"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, useGLTF } from "@react-three/drei";
import type { Group } from "three";

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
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

function GlbSculpture({ url, active }: { url: string; active: boolean }) {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(url);

  useFrame((_, delta) => {
    if (active && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export interface AmbientModelCanvasProps {
  modelUrl: string | null;
  fallback: React.ReactNode;
  className?: string;
}

/**
 * Progressive 3D enhancement for desktop viewports when a `.glb` asset exists.
 * Pauses rendering when offscreen and falls back cleanly on mobile, reduced motion, or missing WebGL.
 */
export function AmbientModelCanvas({
  modelUrl,
  fallback,
  className = "",
}: AmbientModelCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!modelUrl) {
      setCanRender3D(false);
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      setCanRender3D(desktopQuery.matches && !motionQuery.matches);
    };

    evaluate();
    desktopQuery.addEventListener("change", evaluate);
    motionQuery.addEventListener("change", evaluate);

    return () => {
      desktopQuery.removeEventListener("change", evaluate);
      motionQuery.removeEventListener("change", evaluate);
    };
  }, [modelUrl]);

  useEffect(() => {
    if (!canRender3D) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "100px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [canRender3D]);

  if (!modelUrl || !canRender3D) {
    return <>{fallback}</>;
  }

  return (
    <ModelErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <div ref={containerRef} className={`relative h-full w-full ${className}`}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={isVisible ? "always" : "never"}
            camera={{ position: [0, 0, 4.2], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.45} />
            <directionalLight
              position={[4, 5, 4]}
              intensity={1.6}
              color="#f5f5f0"
            />
            <directionalLight
              position={[-4, -2, -3]}
              intensity={0.85}
              color="#168cff"
            />
            <GlbSculpture url={modelUrl} active={isVisible} />
          </Canvas>
        </div>
      </Suspense>
    </ModelErrorBoundary>
  );
}
