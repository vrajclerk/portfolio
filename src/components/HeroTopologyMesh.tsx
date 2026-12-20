"use client";

import React, { useState } from "react";

interface TopologyNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
}

const MESH_NODES: TopologyNode[] = [
  { id: "ingress", label: "API Gateway", sublabel: "HTTP/2 • TLS", x: 110, y: 80 },
  { id: "fastapi", label: "FastAPI / Python", sublabel: "Async Workers", x: 320, y: 60 },
  { id: "postgres", label: "PostgreSQL", sublabel: "ACID + Indexes", x: 200, y: 205 },
  { id: "opensearch", label: "OpenSearch", sublabel: "<100ms Queries", x: 435, y: 190 },
  { id: "aws", label: "AWS Lambda & S3", sublabel: "Streams • CDC", x: 540, y: 85 },
];

const MESH_EDGES: Array<[string, string]> = [
  ["ingress", "fastapi"],
  ["fastapi", "postgres"],
  ["fastapi", "opensearch"],
  ["postgres", "opensearch"],
  ["fastapi", "aws"],
  ["aws", "opensearch"],
];

export function HeroTopologyMesh({ enabled = true }: { enabled?: boolean }) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-45 dark:opacity-35 select-none"
      aria-hidden="true"
    >
      {/* Subtle Blueprint Grid */}
      <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_30%,black_25%,transparent_75%)]" />

      {/* Interactive Service Topology Overlay (Right/Top backdrop on desktop) */}
      <svg
        viewBox="0 0 640 280"
        fill="none"
        className="hidden lg:block absolute right-0 top-2 w-[560px] h-[250px] text-border dark:text-white/15 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_95%)]"
      >
        {MESH_EDGES.map(([fromId, toId]) => {
          const from = MESH_NODES.find((n) => n.id === fromId)!;
          const to = MESH_NODES.find((n) => n.id === toId)!;
          const isHighlighted = hoveredNode === fromId || hoveredNode === toId;
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isHighlighted ? "var(--accent)" : "currentColor"}
              strokeWidth={isHighlighted ? "1.6" : "1"}
              strokeDasharray="4 4"
              className="transition-colors duration-300"
            />
          );
        })}

        {MESH_NODES.map((node) => {
          const isActive = hoveredNode === node.id;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              className="pointer-events-auto cursor-default"
            >
              <circle
                r={isActive ? 7 : 5}
                className="fill-background stroke-accent transition-all duration-200"
                strokeWidth="1.75"
              />
              <circle r="2" className="fill-accent" />
              <text
                x="11"
                y="-2"
                className="fill-foreground/70 font-mono text-[9px] font-semibold"
              >
                {node.label}
              </text>
              <text
                x="11"
                y="9"
                className="fill-muted-foreground/70 font-mono text-[8px]"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

