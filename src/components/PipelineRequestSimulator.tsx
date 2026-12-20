"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

type SimMode = "normal" | "duplicate" | "burst";

type NodeKey = "gw" | "api" | "guard" | "pg" | "os";
type EdgeKey = "edge-1" | "edge-2" | "edge-3" | "edge-4";

interface TraceEntry {
  id: string;
  text: string;
  tone: "default" | "accent" | "ok" | "warn";
}

interface SimKpis {
  latency: string;
  dupes: string;
  queue: string;
  status: string;
  stateLabel: string;
}

const INITIAL_KPIS: Record<SimMode, SimKpis> = {
  normal: {
    latency: "38ms",
    dupes: "0",
    queue: "0",
    status: "200 OK",
    stateLabel: "RUNNING • NORMAL PATH",
  },
  duplicate: {
    latency: "14ms",
    dupes: "0",
    queue: "0",
    status: "200 REPLAY",
    stateLabel: "RUNNING • DUPLICATE WEBHOOK GUARD",
  },
  burst: {
    latency: "<48ms",
    dupes: "0",
    queue: "800+",
    status: "202 ACK",
    stateLabel: "RUNNING • 800+ USER BURST",
  },
};

function isReducedMotionPreferred(): boolean {
  if (typeof window === "undefined") return true;
  if (document.documentElement.getAttribute("data-motion") === "disabled") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Interactive Backend Request & Fault Simulator.
 * Lets visitors trigger real production execution scenarios (normal request, duplicate webhook
 * idempotency guard, and 800+ Locust burst queue offloading) with live packet flow and trace logs.
 */
export function PipelineRequestSimulator({ enabled = true }: { enabled?: boolean }) {
  const [mode, setMode] = useState<SimMode>("normal");
  const [kpis, setKpis] = useState<SimKpis>(INITIAL_KPIS.normal);
  const [activeNodes, setActiveNodes] = useState<Partial<Record<NodeKey, "hit" | "guard">>>({});
  const [activeEdges, setActiveEdges] = useState<EdgeKey[]>([]);
  const [traces, setTraces] = useState<TraceEntry[]>([]);

  const packetLayerRef = useRef<SVGGElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const rafsRef = useRef<number[]>([]);
  const runTokenRef = useRef(0);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    rafsRef.current.forEach((r) => window.cancelAnimationFrame(r));
    rafsRef.current = [];
    if (packetLayerRef.current) {
      packetLayerRef.current.innerHTML = "";
    }
  }, []);

  const schedule = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
  }, []);

  const appendTrace = useCallback(
    (text: string, tone: TraceEntry["tone"], runToken: number) => {
      if (runTokenRef.current !== runToken) return;
      setTraces((prev) => [
        ...prev,
        { id: `${runToken}-${prev.length}-${text.slice(0, 12)}`, text, tone },
      ]);
    },
    []
  );

  const spawnPacket = useCallback(
    (
      points: [number, number][],
      color: string,
      durationMs: number,
      runToken: number,
      onDone?: () => void
    ) => {
      const layer = packetLayerRef.current;
      if (!layer || runTokenRef.current !== runToken) return;

      if (!enabled || isReducedMotionPreferred()) {
        if (onDone && runTokenRef.current === runToken) onDone();
        return;
      }

      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", "5.5");
      circle.setAttribute("fill", color);
      circle.setAttribute("stroke", "#FFFFFF");
      circle.setAttribute("stroke-width", "1.5");
      layer.appendChild(circle);

      const start = performance.now();
      const frame = (now: number) => {
        if (runTokenRef.current !== runToken) {
          circle.remove();
          return;
        }
        const t = Math.min(1, (now - start) / durationMs);
        const segCount = points.length - 1;
        const scaled = t * segCount;
        const idx = Math.min(segCount - 1, Math.floor(scaled));
        const localT = scaled - idx;
        const [x1, y1] = points[idx];
        const [x2, y2] = points[idx + 1];
        circle.setAttribute("cx", String(x1 + (x2 - x1) * localT));
        circle.setAttribute("cy", String(y1 + (y2 - y1) * localT));

        if (t < 1) {
          const id = window.requestAnimationFrame(frame);
          rafsRef.current.push(id);
        } else {
          circle.remove();
          if (onDone && runTokenRef.current === runToken) onDone();
        }
      };

      const id = window.requestAnimationFrame(frame);
      rafsRef.current.push(id);
    },
    [enabled]
  );

  const runSimulation = useCallback(
    (nextMode: SimMode) => {
      clearScheduled();
      const runToken = ++runTokenRef.current;
      setMode(nextMode);
      setKpis(INITIAL_KPIS[nextMode]);
      setTraces([]);
      setActiveNodes({ gw: "hit" });

      if (nextMode === "normal") {
        setActiveEdges(["edge-1", "edge-2", "edge-3", "edge-4"]);
        appendTrace(
          "[00ms] -> POST /api/v1/events via API Gateway (TLS 1.3)",
          "accent",
          runToken
        );

        spawnPacket(
          [
            [75, 110],
            [275, 110],
            [485, 110],
            [720, 65],
          ],
          "var(--accent)",
          1050,
          runToken,
          () => {
            setActiveNodes((prev) => ({ ...prev, pg: "hit" }));
            appendTrace("[24ms] -> PostgreSQL ACID commit complete", "ok", runToken);
          }
        );

        schedule(() => {
          if (runTokenRef.current !== runToken) return;
          setActiveNodes((prev) => ({ ...prev, api: "hit" }));
          appendTrace(
            "[11ms] -> FastAPI Pydantic validation + Auth0 RBAC passed",
            "default",
            runToken
          );
        }, 300);

        schedule(() => {
          if (runTokenRef.current !== runToken) return;
          setActiveNodes((prev) => ({ ...prev, guard: "hit" }));
          appendTrace(
            "[18ms] -> Idempotency-Key registered; dispatching index sync",
            "default",
            runToken
          );
          spawnPacket(
            [
              [485, 110],
              [720, 160],
            ],
            "var(--accent-secondary)",
            520,
            runToken,
            () => {
              setActiveNodes((prev) => ({ ...prev, os: "hit" }));
              appendTrace(
                "[38ms] -> OpenSearch document indexed. Response: 200 OK",
                "ok",
                runToken
              );
              setKpis((prev) => ({
                ...prev,
                stateLabel: "COMPLETE • 200 OK (38ms)",
              }));
            }
          );
        }, 600);
      } else if (nextMode === "duplicate") {
        setActiveEdges(["edge-1", "edge-2"]);
        setActiveNodes({ gw: "hit", api: "hit" });
        appendTrace(
          "[00ms] -> Burst: 2 identical events (evt_9481) arrived concurrently",
          "warn",
          runToken
        );

        spawnPacket(
          [
            [75, 110],
            [275, 110],
            [485, 110],
          ],
          "var(--accent)",
          680,
          runToken,
          () => {
            setActiveNodes((prev) => ({ ...prev, guard: "guard" }));
            appendTrace(
              "[09ms] -> Packet #1 acquired unique (source_id, evt_9481) lock",
              "ok",
              runToken
            );
          }
        );

        schedule(() => {
          if (runTokenRef.current !== runToken) return;
          spawnPacket(
            [
              [75, 110],
              [275, 110],
              [485, 110],
            ],
            "#FBBF24",
            680,
            runToken,
            () => {
              appendTrace(
                "[14ms] -> Packet #2 blocked by ON CONFLICT DO NOTHING -> replaying cached 200 OK (0 duplicate writes)",
                "ok",
                runToken
              );
              setKpis((prev) => ({
                ...prev,
                stateLabel: "GUARDED • 0 DUPLICATE WRITES",
              }));
            }
          );
        }, 200);
      } else {
        setActiveEdges(["edge-1", "edge-2", "edge-3", "edge-4"]);
        setActiveNodes({ gw: "hit", api: "hit" });
        appendTrace(
          "[00ms] -> Locust load spike: 800+ concurrent match submissions",
          "warn",
          runToken
        );

        for (let i = 0; i < 6; i++) {
          schedule(() => {
            spawnPacket(
              [
                [75, 110],
                [275, 110],
                [485, 110],
              ],
              i % 2 === 0 ? "var(--accent)" : "var(--accent-secondary)",
              520,
              runToken,
              () => {
                setActiveNodes((prev) => ({ ...prev, guard: "guard" }));
              }
            );
          }, i * 105);
        }

        schedule(() => {
          if (runTokenRef.current !== runToken) return;
          appendTrace(
            "[31ms] -> FastAPI offloaded ranking recalculations to async worker queue (API ACK <48ms)",
            "ok",
            runToken
          );
          spawnPacket(
            [
              [485, 110],
              [720, 65],
            ],
            "#10B981",
            620,
            runToken,
            () => {
              setActiveNodes((prev) => ({ ...prev, pg: "hit" }));
            }
          );
          spawnPacket(
            [
              [485, 110],
              [720, 160],
            ],
            "var(--accent-secondary)",
            720,
            runToken,
            () => {
              setActiveNodes((prev) => ({ ...prev, os: "hit" }));
              appendTrace(
                "[94ms] -> Background workers drained queue; leaderboards & search updated",
                "ok",
                runToken
              );
              setKpis((prev) => ({
                ...prev,
                stateLabel: "STABLE • 800+ USERS SUSTAINED",
              }));
            }
          );
        }, 700);
      }
    },
    [appendTrace, clearScheduled, schedule, spawnPacket]
  );

  useEffect(() => {
    const id = window.setTimeout(() => runSimulation("normal"), 40);
    return () => {
      window.clearTimeout(id);
      clearScheduled();
    };
  }, [clearScheduled, runSimulation]);

  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [traces]);

  const nodeStyle = (key: NodeKey) => {
    const state = activeNodes[key];
    if (state === "guard") {
      return {
        stroke: "#10B981",
        fill: "rgba(16, 185, 129, 0.14)",
      };
    }
    if (state === "hit") {
      return {
        stroke: "var(--accent)",
        fill: "color-mix(in srgb, var(--accent) 13%, var(--card))",
      };
    }
    return {
      stroke: "var(--border)",
      fill: "var(--card)",
    };
  };

  const edgeIsActive = (edge: EdgeKey) => activeEdges.includes(edge);

  return (
    <div className="rounded-3xl border border-border/80 dark:border-white/10 bg-card/95 dark:bg-[#12161D]/95 p-5 sm:p-7 shadow-xl backdrop-blur-xl">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-5 pb-4 border-b border-border/70">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Interactive Backend Request &amp; Fault Simulator</span>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Trigger real production scenarios to inspect idempotency locks, async burst buffering, and storage commit latency.
          </p>
        </div>

        <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full self-start lg:self-auto shrink-0">
          {kpis.stateLabel}
        </span>
      </div>

      {/* Scenario Switcher Buttons */}
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Backend simulation scenarios">
        {[
          { id: "normal" as SimMode, icon: "▶", label: "Normal Request (200 OK)" },
          { id: "duplicate" as SimMode, icon: "🛡", label: "Duplicate Webhook (Idempotency)" },
          { id: "burst" as SimMode, icon: "⚡", label: "800+ Locust Burst (Queue Offload)" },
        ].map((scenario) => {
          const isActive = mode === scenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => runSimulation(scenario.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? "border-accent bg-accent/15 text-accent shadow-xs"
                  : "border-border/80 bg-muted/50 text-foreground hover:border-accent/60 hover:-translate-y-0.5"
              }`}
            >
              <span aria-hidden="true">{scenario.icon}</span>
              <span>{scenario.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Topology SVG Stage */}
      <div className="relative rounded-2xl border border-border/80 bg-background/90 dark:bg-[#0B0D11]/90 p-3 sm:p-5 overflow-x-auto">
        <svg
          className="w-full min-w-[700px] h-[210px] block"
          viewBox="0 0 860 220"
          role="img"
          aria-label="Live backend execution pipeline topology"
        >
          {/* Connection Edges */}
          {(
            [
              { id: "edge-1" as EdgeKey, d: "M 135 110 L 205 110" },
              { id: "edge-2" as EdgeKey, d: "M 345 110 L 415 110" },
              { id: "edge-3" as EdgeKey, d: "M 555 110 L 635 65" },
              { id: "edge-4" as EdgeKey, d: "M 555 110 L 635 160" },
            ] as const
          ).map((edge) => {
            const active = edgeIsActive(edge.id);
            return (
              <path
                key={edge.id}
                d={edge.d}
                fill="none"
                stroke={active ? "var(--accent)" : "var(--border)"}
                strokeWidth="2"
                strokeDasharray={active ? "6 4" : "5 5"}
                className={active ? "motion-safe:animate-[pulse_1.4s_ease-in-out_infinite]" : ""}
              />
            );
          })}

          {/* Node 1: API Gateway */}
          <g transform="translate(15, 72)">
            <rect
              width="120"
              height="76"
              rx="14"
              strokeWidth="1.5"
              style={nodeStyle("gw")}
              className="transition-colors duration-200"
            />
            <text x="14" y="28" fill="var(--accent)" fontFamily="var(--font-geist-mono)" fontSize="10" fontWeight="700">
              01 INGRESS
            </text>
            <text x="14" y="48" fill="var(--foreground)" fontSize="13" fontWeight="800">
              API Gateway
            </text>
            <text x="14" y="64" fill="var(--muted-foreground)" fontFamily="var(--font-geist-mono)" fontSize="10">
              TLS • Auth0 JWT
            </text>
          </g>

          {/* Node 2: FastAPI */}
          <g transform="translate(205, 72)">
            <rect
              width="140"
              height="76"
              rx="14"
              strokeWidth="1.5"
              style={nodeStyle("api")}
              className="transition-colors duration-200"
            />
            <text x="14" y="28" fill="var(--accent)" fontFamily="var(--font-geist-mono)" fontSize="10" fontWeight="700">
              02 COMPUTE
            </text>
            <text x="14" y="48" fill="var(--foreground)" fontSize="13" fontWeight="800">
              FastAPI Service
            </text>
            <text x="14" y="64" fill="var(--muted-foreground)" fontFamily="var(--font-geist-mono)" fontSize="10">
              Pydantic • Async
            </text>
          </g>

          {/* Node 3: Idempotency & Queue */}
          <g transform="translate(415, 72)">
            <rect
              width="140"
              height="76"
              rx="14"
              strokeWidth="1.5"
              style={nodeStyle("guard")}
              className="transition-colors duration-200"
            />
            <text x="14" y="28" fill="var(--accent)" fontFamily="var(--font-geist-mono)" fontSize="10" fontWeight="700">
              03 GUARD / QUEUE
            </text>
            <text x="14" y="48" fill="var(--foreground)" fontSize="13" fontWeight="800">
              Dedup &amp; Buffer
            </text>
            <text x="14" y="64" fill="var(--muted-foreground)" fontFamily="var(--font-geist-mono)" fontSize="10">
              Unique Key • Async
            </text>
          </g>

          {/* Node 4A: PostgreSQL */}
          <g transform="translate(635, 25)">
            <rect
              width="205"
              height="76"
              rx="14"
              strokeWidth="1.5"
              style={nodeStyle("pg")}
              className="transition-colors duration-200"
            />
            <text x="14" y="28" fill="var(--accent-secondary)" fontFamily="var(--font-geist-mono)" fontSize="10" fontWeight="700">
              04A ACID STORE
            </text>
            <text x="14" y="48" fill="var(--foreground)" fontSize="13" fontWeight="800">
              PostgreSQL
            </text>
            <text x="14" y="64" fill="var(--muted-foreground)" fontFamily="var(--font-geist-mono)" fontSize="10">
              ON CONFLICT DO NOTHING
            </text>
          </g>

          {/* Node 4B: OpenSearch + Streams */}
          <g transform="translate(635, 122)">
            <rect
              width="205"
              height="76"
              rx="14"
              strokeWidth="1.5"
              style={nodeStyle("os")}
              className="transition-colors duration-200"
            />
            <text x="14" y="28" fill="var(--accent-secondary)" fontFamily="var(--font-geist-mono)" fontSize="10" fontWeight="700">
              04B SEARCH &amp; CDC
            </text>
            <text x="14" y="48" fill="var(--foreground)" fontSize="13" fontWeight="800">
              OpenSearch + Streams
            </text>
            <text x="14" y="64" fill="var(--muted-foreground)" fontFamily="var(--font-geist-mono)" fontSize="10">
              &lt;100ms Indexed Query
            </text>
          </g>

          {/* Dynamic Packet Layer */}
          <g ref={packetLayerRef} />
        </svg>
      </div>

      {/* Bottom Trace Console & KPI Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4">
        <div
          ref={consoleRef}
          aria-live="polite"
          className="lg:col-span-7 rounded-2xl border border-border/80 bg-[#07090C] text-[#E2E8F0] p-3.5 font-mono text-xs h-[148px] overflow-y-auto space-y-1.5"
        >
          {traces.length === 0 ? (
            <div className="text-[#FF8A3D]">[sys] Initializing trace pipeline...</div>
          ) : (
            traces.map((entry) => (
              <div
                key={entry.id}
                className={
                  entry.tone === "ok"
                    ? "text-[#34D399]"
                    : entry.tone === "warn"
                    ? "text-[#FBBF24]"
                    : entry.tone === "accent"
                    ? "text-[#FF8A3D]"
                    : "text-[#E2E8F0]"
                }
              >
                {entry.text}
              </div>
            ))
          )}
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
          {[
            { value: kpis.latency, label: "API Ack Latency" },
            { value: kpis.dupes, label: "Duplicate Mutations" },
            { value: kpis.queue, label: "Queued Burst Jobs" },
            { value: kpis.status, label: "Last Response" },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded-xl border border-border/80 bg-muted/40 dark:bg-muted/30 p-3 flex flex-col justify-center"
            >
              <div className="font-mono text-lg sm:text-xl font-extrabold text-accent">
                {tile.value}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{tile.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
