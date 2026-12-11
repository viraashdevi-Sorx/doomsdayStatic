import { useEffect, useMemo, useRef, useState } from "react";
import { forceCenter, forceCollide, forceLink, forceManyBody, forceSimulation } from "d3-force";
import { characters, imageFor } from "../data/characters";

const R = 26;

const TEAM_COLORS = {
  xmen: "#f5c518",
  wakanda: "#2ecc71",
  fantastic: "#4fc3f7",
  avengers: "#d32f2f",
};

function teamColor(team = "") {
  const t = team.toLowerCase();
  if (t.includes("x-men")) return TEAM_COLORS.xmen;
  if (t.includes("wakanda")) return TEAM_COLORS.wakanda;
  if (t.includes("fantastic")) return TEAM_COLORS.fantastic;
  if (t.includes("avengers")) return TEAM_COLORS.avengers;
  return "#8e7cc3";
}

function edgeClass(relation = "") {
  const r = relation.toLowerCase();
  if (r.includes("nemesis") || r.includes("archenemy")) return "graph-edge graph-edge-nemesis";
  if (r.includes("rival")) return "graph-edge graph-edge-rival";
  return "graph-edge";
}

const TEAMS = [
  "All",
  ...new Set(characters.map((c) => c.team)),
];

export default function GraphView({ onSelect }) {
  const [positions, setPositions] = useState(null);
  const [hover, setHover] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [team, setTeam] = useState("All");
  const dragRef = useRef(null);
  const svgRef = useRef(null);

  const { nodes, links } = useMemo(() => {
    const filtered = team === "All" ? characters : characters.filter((c) => c.team === team);
    const nodes = filtered.map((c) => ({ ...c }));
    const names = new Set(nodes.map((n) => n.name));
    const seen = new Set();
    const links = [];
    for (const n of nodes) {
      for (const r of n.relations || []) {
        if (!names.has(r.name) || r.name === n.name) continue;
        const key = [n.name, r.name].sort().join("|");
        if (seen.has(key)) continue;
        seen.add(key);
        links.push({ source: n.name, target: r.name, relation: r.relation });
      }
    }
    return { nodes, links };
  }, [team]);

  useEffect(() => {
    setPositions(null);
    const simNodes = nodes.map((n) => ({ ...n }));
    const simLinks = links.map((l) => ({ ...l }));
    const sim = forceSimulation(simNodes)
      .force("charge", forceManyBody().strength(-260))
      .force("link", forceLink(simLinks).id((d) => d.name).distance(140))
      .force("collide", forceCollide(R + 14))
      .force("center", forceCenter(0, 0))
      .stop();
    sim.tick(400);
    const xs = simNodes.map((n) => n.x);
    const ys = simNodes.map((n) => n.y);
    const minX = Math.min(...xs) - 80;
    const maxX = Math.max(...xs) + 80;
    const minY = Math.min(...ys) - 80;
    const maxY = Math.max(...ys) + 80;
    const w = maxX - minX;
    const h = maxY - minY;
    setPositions({
      nodes: simNodes.map((n) => ({
        ...n,
        x: n.x - (minX + maxX) / 2,
        y: n.y - (minY + maxY) / 2,
      })),
      links: simLinks.map((l) => ({
        ...l,
        x1: l.source.x - (minX + maxX) / 2,
        y1: l.source.y - (minY + maxY) / 2,
        x2: l.target.x - (minX + maxX) / 2,
        y2: l.target.y - (minY + maxY) / 2,
      })),
      width: w,
      height: h,
    });
  }, [nodes, links]);

  const nodeByName = useMemo(
    () => Object.fromEntries((positions?.nodes || []).map((n) => [n.name, n])),
    [positions]
  );

  const onWheel = (e) => {
    e.preventDefault();
    setZoom((z) => Math.min(3, Math.max(0.3, z * (e.deltaY < 0 ? 1.1 : 0.9))));
  };

  const onPointerDown = (e) => {
    dragRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    setPan({ x: e.clientX - dragRef.current.x, y: e.clientY - dragRef.current.y });
  };
  const onPointerUp = () => (dragRef.current = null);

  if (!positions) return <div className="graph-loading">Building relationship graph…</div>;

  const { width, height } = positions;

  return (
    <div className="graph-wrap">
      <div className="graph-controls">
        <select value={team} onChange={(e) => setTeam(e.target.value)}>
          {TEAMS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button onClick={() => setZoom((z) => Math.min(3, z * 1.2))}>+</button>
        <button onClick={() => setZoom((z) => Math.max(0.3, z * 0.8))}>−</button>
        <button
          onClick={() => {
            setZoom(1);
            setPan({ x: 0, y: 0 });
          }}
        >
          Reset
        </button>
        <span className="graph-hint">Scroll to zoom · drag to pan · click a node for details</span>
      </div>
      <svg
        ref={svgRef}
        className="graph"
        viewBox={`${-width / 2} ${-height / 2} ${width} ${height}`}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "center",
        }}
      >
        <defs>
          {positions.nodes.map((n) => (
            <clipPath key={n.name} id={`clip-${n.name.replace(/\W+/g, "-")}`}>
              <circle r={R} />
            </clipPath>
          ))}
        </defs>
        {positions.links.map((l, i) => (
          <line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            className={edgeClass(l.relation)}
          />
        ))}
        {positions.nodes.map((n) => {
          const img = imageFor(n.name);
          return (
            <g
              key={n.name}
              transform={`translate(${n.x}, ${n.y})`}
              className="graph-node"
              onClick={() => onSelect(characters.find((c) => c.name === n.name))}
              onMouseEnter={() => setHover(n.name)}
              onMouseLeave={() => setHover(null)}
            >
              <circle r={R} className="graph-node-bg" style={{ stroke: teamColor(n.team) }} />
              {img ? (
                <image
                  href={img}
                  width={R * 2}
                  height={R * 2}
                  x={-R}
                  y={-R}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#clip-${n.name.replace(/\W+/g, "-")})`}
                />
              ) : (
                <text y="6" textAnchor="middle" className="graph-node-letter">
                  {n.name[0]}
                </text>
              )}
              <text y={R + 16} textAnchor="middle" className="graph-node-label">
                {n.name}
              </text>
            </g>
          );
        })}
        {hover && nodeByName[hover] && (
          <g transform={`translate(${nodeByName[hover].x}, ${nodeByName[hover].y - R - 14})`} pointerEvents="none">
            <text textAnchor="middle" className="graph-tooltip">
              {hover}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
