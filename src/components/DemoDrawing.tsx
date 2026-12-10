/** Kleine Linienzeichnungen zu den drei bestehenden Kapiteln jeder Demo.
 * Die zweite Kontur hebt die jeweilige Aktion hervor. */
const drawings: Record<string, [string, string][]> = {
  'scene-7': [
    ['M10 47V20L32 6L54 20V47H10ZM19 27H26V34H19ZM34 47V27H44V47', 'M55 32H77M69 24L77 32L69 40'],
    ['M12 46C12 29 45 29 45 46ZM37 18A9 9 0 1 1 19 18A9 9 0 1 1 37 18Z', 'M50 27L58 35L74 16'],
    ['M44 20L35 11H21L6 26L25 45H38L44 39', 'M38 34L47 43H61L76 28L57 9H44L32 21L38 27L49 16'],
  ],
  'scene-9': [
    ['M10 18A6 6 0 1 0 22 18A6 6 0 1 0 10 18M5 38C5 26 27 26 27 38M58 18A6 6 0 1 0 70 18A6 6 0 1 0 58 18M53 38C53 26 75 26 75 38', 'M31 15A9 9 0 1 0 49 15A9 9 0 1 0 31 15M25 46C25 25 55 25 55 46Z'],
    ['M14 11H66V47H14ZM14 22H66M26 6V15M54 6V15', 'M33 34L38 39L48 28'],
    ['M9 21L40 4L71 21V49H9ZM9 21L40 39L71 21M9 49L30 33M71 49L50 33', 'M23 28V15H57V28M32 22H48'],
  ],
  'scene-12': [
    ['M5 8H14L23 37H63L72 16H17M32 46A3 3 0 1 1 26 46A3 3 0 1 1 32 46M61 46A3 3 0 1 1 55 46A3 3 0 1 1 61 46', 'M31 26H57M44 20V32'],
    ['M5 17H27M5 27H22M5 37H27', 'M68 24A17 17 0 1 0 65 38M68 11V24H55M51 17V28L58 32'],
    ['M11 15L40 4L69 15L40 27ZM11 15V39L40 51L69 39V15M40 27V51', 'M25 10L54 21V32'],
  ],
  'scene-15': [
    ['M8 7H62V37H30L18 48V37H8ZM19 17H47M19 26H36', 'M56 30H74V48M74 30L53 51'],
    ['M7 28H29M29 28Q37 28 37 20V17Q37 11 43 11H64M37 28V37Q37 44 44 44H64', 'M58 5L65 11L58 17M58 38L65 44L58 50'],
    ['M6 12H46V39H26M14 39H6V12M46 20H62L74 32V39H68M56 39H46M26 40A6 6 0 1 1 14 40A6 6 0 1 1 26 40M68 40A6 6 0 1 1 56 40A6 6 0 1 1 68 40', 'M16 24L23 31L36 18'],
  ],
};

export function DemoDrawing({id, index}: {id: string; index: number}) {
  const paths = drawings[id]?.[index];
  if (!paths) return null;
  return (
    <svg className="demo-drawing" viewBox="0 0 80 56" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[0]}/>
      <path d={paths[1]} pathLength="1"/>
    </svg>
  );
}
