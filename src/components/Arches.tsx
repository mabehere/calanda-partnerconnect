// Markenmotiv aus docs/design-system/preview.html: Ofenfenster mit drei Bögen (ember, flame, amber) in einer Russ-Platte.
export function Arches({className = ''}: {className?: string}) {
  return (
    <svg className={`arches ${className}`} viewBox="0 0 480 312" aria-hidden="true">
      <defs><clipPath id="arches-window"><rect x="0" y="0" width="480" height="232"/></clipPath></defs>
      <rect className="arch-slab" x="24" y="-16" width="208" height="288" rx="8"/>
      <g clipPath="url(#arches-window)">
        <rect className="arch-ember" x="56" y="64" width="144" height="400" rx="72"/>
        <rect className="arch-flame" x="80" y="112" width="96" height="400" rx="48"/>
        <rect className="arch-amber" x="104" y="160" width="48" height="400" rx="24"/>
      </g>
      <rect className="arch-amber" x="248" y="40" width="112" height="64" rx="8"/>
      <rect className="arch-ember" x="248" y="120" width="112" height="152" rx="8"/>
      <rect className="arch-flame" x="376" y="40" width="128" height="232" rx="8"/>
    </svg>
  );
}

/** Kleines Markenzeichen für die Oberleiste. */
export function ArchMark() {
  return (
    <svg className="arch-mark" viewBox="0 0 24 24" aria-hidden="true">
      <rect className="arch-ember" x="2" y="4" width="20" height="24" rx="10"/>
      <rect className="arch-flame" x="6" y="10" width="12" height="18" rx="6"/>
      <rect className="arch-amber" x="10" y="16" width="4" height="12" rx="2"/>
    </svg>
  );
}
