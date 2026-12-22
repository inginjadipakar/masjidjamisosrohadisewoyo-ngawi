/** Pola kerawang bunga seperti panel putih di fasad masjid. Dipakai sebagai isian SVG. */
export function KerawangPattern({ id, size }: { id: string; size: number }) {
  const h = size * Math.sqrt(3);
  const rosettes: [number, number][] = [
    [size / 2, h / 2],
    [0, 0],
    [size, 0],
    [0, h],
    [size, h],
  ];
  return (
    <pattern id={id} width={size} height={h} patternUnits="userSpaceOnUse">
      <g fill="none" stroke="currentColor" strokeWidth={size * 0.075}>
        {rosettes.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            {[0, 30, 60, 90, 120, 150].map((a) => (
              <ellipse key={a} rx={size * 0.5} ry={size * 0.13} transform={`rotate(${a})`} />
            ))}
          </g>
        ))}
      </g>
    </pattern>
  );
}
