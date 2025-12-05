"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { useDrag } from "@use-gesture/react";
import { CONTESTANTS } from "@/core/config";
import { useGameStore } from "@/store/gameStore";

// Color palette for connection lines
const CONNECTION_COLORS = [
  "#f43f5e", // rose
  "#f97316", // orange
  "#eab308", // yellow
  "#22c55e", // green
  "#06b6d4", // cyan
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#14b8a6", // teal
  "#6366f1", // indigo
  "#84cc16", // lime
];

// Animated chevron arrow head component that moves along a path
function AnimatedArrow({
  start,
  end,
  offset,
  speed,
  color,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  offset: number;
  speed: number;
  color: string;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const progressRef = useRef(offset);

  // Calculate direction and perpendicular vectors for the chevron
  const { direction, perpendicular } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(end, start).normalize();
    const perp = new THREE.Vector3()
      .crossVectors(dir, new THREE.Vector3(0, 0, 1))
      .normalize();
    return { direction: dir, perpendicular: perp };
  }, [start, end]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      progressRef.current += delta * speed;
      if (progressRef.current > 0.95) {
        progressRef.current = 0.05;
      }

      const pos = new THREE.Vector3().lerpVectors(
        start,
        end,
        progressRef.current
      );
      groupRef.current.position.copy(pos);
    }
  });

  // Chevron points: > shape pointing in direction of travel
  const size = 0.2;
  const tip = direction.clone().multiplyScalar(size);
  const backLeft = perpendicular.clone().multiplyScalar(size * 0.8);
  const backRight = perpendicular.clone().multiplyScalar(-size * 0.8);
  const opacity = 0.5;

  return (
    <group ref={groupRef}>
      <Line
        points={[backLeft, tip, backRight]}
        color={color}
        lineWidth={3}
        transparent
        opacity={opacity}
      />
    </group>
  );
}

// Connection line with animated arrows
function ConnectionLine({
  start,
  end,
  color,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  color: string;
}) {
  const arrowCount = 3;
  const arrowSpeed = 0.15;
  const arrows = useMemo(() => {
    return Array.from({ length: arrowCount }, (_, i) => ({
      offset: i / arrowCount,
      speed: arrowSpeed,
    }));
  }, []);

  return (
    <group>
      <Line
        points={[start, end]}
        color={color}
        lineWidth={1.5}
        transparent
        opacity={0.3}
      />
      {arrows.map((arrow, i) => (
        <AnimatedArrow
          key={i}
          start={start}
          end={end}
          offset={arrow.offset}
          speed={arrow.speed}
          color={color}
        />
      ))}
    </group>
  );
}

interface ContestantNodeProps {
  position: THREE.Vector3;
  contestant: { id: string; name: string; avatar: string };
  onDragStart: (id: string) => void;
  onDrag: (id: string, point: THREE.Vector3) => void;
  onDragEnd: (id: string) => void;
  onClick: (id: string) => void;
  isSelected: boolean;
  isTarget: boolean;
  borderColor?: string;
}

function ContestantNode({
  position,
  contestant,
  onDragStart,
  onDrag,
  onDragEnd,
  onClick,
  isSelected,
  isTarget,
  borderColor,
}: ContestantNodeProps) {
  const mesh = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Group>(null!);
  const [hovered, setHover] = useState(false);
  const { camera, size } = useThree();

  // Generate stable random rotation offset and direction based on contestant id
  const { ringRotationOffset, ringRotationDirection } = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < contestant.id.length; i++) {
      hash = contestant.id.charCodeAt(i) + ((hash << 5) - hash);
    }
    return {
      ringRotationOffset: ((hash % 100) / 100) * Math.PI * 2,
      ringRotationDirection: hash % 2 === 0 ? 1 : -1,
    };
  }, [contestant.id]);

  useFrame(() => {
    if (mesh.current) {
      // Gentle float animation
      mesh.current.rotation.y += 0.005;
      if (hovered || isSelected || isTarget) {
        mesh.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
      } else {
        mesh.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.01 * ringRotationDirection;
      if (hovered || isSelected || isTarget) {
        ringRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
      } else {
        ringRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  const bind = useDrag(({ active, xy: [x, y], event }) => {
    event.stopPropagation();
    if (active) {
      // Convert screen coordinates to world coordinates for z=0 plane
      const nX = (x / size.width) * 2 - 1;
      const nY = -(y / size.height) * 2 + 1;
      const vec = new THREE.Vector3(nX, nY, 0.5);
      vec.unproject(camera);
      const dir = vec.sub(camera.position).normalize();
      const distance = -camera.position.z / dir.z;
      const pos = camera.position.clone().add(dir.multiplyScalar(distance));

      onDrag(contestant.id, pos);
    } else {
      onDragEnd(contestant.id);
    }
    if (active && !isSelected) onDragStart(contestant.id);
  });

  return (
    <group position={position} {...bind()}>
      <mesh
        ref={mesh}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        onClick={(e) => {
          e.stopPropagation();
          onClick(contestant.id);
        }}
      >
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color={
            isSelected
              ? "#40619b"
              : isTarget
              ? "#10b981"
              : hovered
              ? "#60a5fa"
              : "#ffffff"
          }
          emissive={isSelected ? "#40619b" : isTarget ? "#10b981" : "#000000"}
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* Border ring segments for giver nodes - dashed to show rotation */}
      {borderColor && (
        <group ref={ringRef} rotation={[0, 0, ringRotationOffset]}>
          {[0, 1, 2, 3].map((i) => (
            <mesh
              key={i}
              rotation={[Math.PI / 2, 0, (i * Math.PI) / 2]}
              position={[0, 0, 0]}
            >
              <torusGeometry args={[0.75, 0.06, 8, 16, Math.PI * 0.46]} />
              <meshStandardMaterial
                color={borderColor}
                emissive={borderColor}
                emissiveIntensity={0.8}
              />
            </mesh>
          ))}
        </group>
      )}
      <Text
        position={[0, position.y < 0 ? 1 : -1, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {contestant.name}
      </Text>
    </group>
  );
}

export default function ContestantNodes() {
  const makeGuess = useGameStore((state) => state.makeGuess);
  const removeGuess = useGameStore((state) => state.removeGuess);
  const guesses = useGameStore((state) => state.guesses);

  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [dragPosition, setDragPosition] = useState<THREE.Vector3 | null>(null);

  // Calculate positions - clean two-ring layout
  const positions = useMemo(() => {
    const count = CONTESTANTS.length;

    // For small counts (up to 8), use a single circle
    if (count <= 8) {
      const radius = 4;
      return CONTESTANTS.map((c, i) => {
        const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
        return {
          id: c.id,
          vec: new THREE.Vector3(
            Math.cos(angle) * radius,
            Math.sin(angle) * radius,
            0
          ),
        };
      });
    }

    // For larger counts, use two clean rings
    const outerRadius = 5;
    const innerRadius = 2.5;

    // Split: more nodes on outer ring
    const innerCount = Math.floor(count * 0.4);
    const outerCount = count - innerCount;

    const result: { id: string; vec: THREE.Vector3 }[] = [];

    // Outer ring
    for (let i = 0; i < outerCount; i++) {
      const angle = (i / outerCount) * Math.PI * 2 - Math.PI / 2;
      result.push({
        id: CONTESTANTS[i].id,
        vec: new THREE.Vector3(
          Math.cos(angle) * outerRadius,
          Math.sin(angle) * outerRadius,
          0
        ),
      });
    }

    // Inner ring - offset by half a step for visual separation
    const innerOffset = Math.PI / innerCount;
    for (let i = 0; i < innerCount; i++) {
      const angle = (i / innerCount) * Math.PI * 2 - Math.PI / 2 + innerOffset;
      result.push({
        id: CONTESTANTS[outerCount + i].id,
        vec: new THREE.Vector3(
          Math.cos(angle) * innerRadius,
          Math.sin(angle) * innerRadius,
          0
        ),
      });
    }

    return result;
  }, []);

  const handleDragStart = (id: string) => {
    setDraggedId(id);
  };

  const handleDrag = (id: string, point: THREE.Vector3) => {
    setDragPosition(point);

    // Simple distance check against other nodes
    let found = null;
    for (const p of positions) {
      if (p.id !== id && p.vec.distanceTo(point) < 1.0) {
        found = p.id;
        break;
      }
    }
    setHoveredId(found);
  };

  const handleDragEnd = (id: string) => {
    if (hoveredId && hoveredId !== id) {
      makeGuess(id, hoveredId);
    }
    setDraggedId(null);
    setHoveredId(null);
    setDragPosition(null);
  };

  const handleClick = (id: string) => {
    // Only remove guess if this node is a giver (has a guess)
    if (guesses[id]) {
      removeGuess(id);
    }
  };

  // Map giver IDs to colors
  const giverColors = useMemo(() => {
    const colors: Record<string, string> = {};
    Object.keys(guesses).forEach((giverId, index) => {
      colors[giverId] = CONNECTION_COLORS[index % CONNECTION_COLORS.length];
    });
    return colors;
  }, [guesses]);

  return (
    <group>
      {positions.map((p, i) => (
        <ContestantNode
          key={p.id}
          position={p.vec}
          contestant={CONTESTANTS[i]}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onClick={handleClick}
          isSelected={draggedId === p.id}
          isTarget={hoveredId === p.id}
          borderColor={giverColors[p.id]}
        />
      ))}

      {/* Draw lines with animated arrows for existing guesses */}
      {Object.entries(guesses).map(([giverId, receiverId]) => {
        const start = positions.find((p) => p.id === giverId)?.vec;
        const end = positions.find((p) => p.id === receiverId)?.vec;
        const color = giverColors[giverId] || "#40619b";
        if (start && end) {
          return (
            <ConnectionLine
              key={`${giverId}-${receiverId}`}
              start={start}
              end={end}
              color={color}
            />
          );
        }
        return null;
      })}

      {/* Draw active drag line */}
      {draggedId && dragPosition && (
        <Line
          points={[
            positions.find((p) => p.id === draggedId)!.vec,
            dragPosition,
          ]}
          color="white"
          lineWidth={1}
          dashed
        />
      )}
    </group>
  );
}
