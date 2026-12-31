// Project a trefoil as a stack of rings, drawing the nearest strands last.
function ring(_, i) {
  const t = i * Math.PI * 2 / 300;
  const x = 45 * (Math.sin(t) + 2 * Math.sin(2 * t));
  const y = 45 * (Math.cos(t) - 2 * Math.cos(2 * t));
  const z = -Math.sin(3 * t);
  const dx = Math.cos(t) + 4 * Math.cos(2 * t);
  const dy = -Math.sin(t) + 4 * Math.sin(2 * t);
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  const slope = 3 * Math.cos(3 * t);
  const radius = 35 * Math.abs(slope) / Math.hypot(dx, dy, slope);
  return { i, z, x, y, angle, radius };
}

const rings = Array.from({ length: 300 }, ring).sort((a, b) => a.z - b.z)
  .map(({i, z, x, y, angle, radius}) =>
    <ellipse key={i} transform={`translate(${x} ${y}) rotate(${angle})`} rx={radius + 1.6} ry={35}
      stroke={`hsl(${183 - 24 * z} 90% ${53 + 22 * z}%)`} fill="#0a2033" fillOpacity=".36" />);

export default function Knot() {
  return (
    <svg className="knot" viewBox="-220 -185 440 370" fill="none" aria-hidden="true">
      <g stroke="#7af8e4" strokeOpacity=".35">
        <circle r="164" strokeDasharray="3 6"/>
        <ellipse rx="212" ry="99" transform="rotate(-30)"/>
        <path d="M-188 -115h12m-6 -6v12M170 81h12m-6 -6v12"/>
      </g>
      <g fill="#92ffed">
        <circle cx="-184" cy="106" r="4"/><circle cx="184" cy="-106" r="4"/>
        <circle cx="-89" cy="-138" r="3"/><circle cx="95" cy="134" r="3"/>
      </g>
      <g transform="rotate(17) translate(0 10)" strokeWidth=".95">{rings}</g>
    </svg>
  );
}
