interface MovingLightProps {
  radius: number;
  background: string;
  light: string;
  base: string;
}

/** Card backing with a soft light travelling around its edge. */
export function MovingLight({ radius, background, light, base }: MovingLightProps) {
  return (
    <div className="moving-light" style={{ backgroundColor: base, borderRadius: radius }}>
      <div className="moving-light-spot" style={{ background: light }} />
      <div className="moving-light-fill" style={{ backgroundColor: background, borderRadius: radius }} />
    </div>
  );
}
