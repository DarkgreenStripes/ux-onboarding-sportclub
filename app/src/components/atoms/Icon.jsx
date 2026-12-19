// Atom: simple SVG icons from the library's peer dependency. No hex values.
import Svg, { Circle, Path, Rect } from 'react-native-svg'
import { colors } from '../../theme'

const PATHS = {
  logo: ['M2 2 18 18', 'M18 2 2 18'],
  search: ['M3 8a5 5 0 1 0 10 0a5 5 0 1 0-10 0', 'M13 13l5 5'],
  check: ['M4 10l4 4 8-9'],
  dashboard: ['M5 0 0 4h2v6h6V4h2z'],
  bell: ['M2 9 2 4 6 0 10 4 10 9 12 11 0 11Z'],
  user: ['M10 7a3 3 0 1 0 0-6a3 3 0 1 0 0 6', 'M4 18c0-3 3-5 6-5s6 2 6 5'],
  team: ['M3 0 0 3 3 6 6 3Z', 'M9 1 6 4 9 7 12 4Z'],
}

export default function Icon({ name = 'check', size = 16, color = colors.onSurface }) {
  if (name === 'logo') {
    return (
      <Svg width={size} height={size} viewBox="0 0 20 20">
        <Rect x="1" y="1" width="18" height="18" stroke={color} strokeWidth="1" fill="none" />
        <Path d="M2 2 18 18M18 2 2 18" stroke={color} strokeWidth="1" />
      </Svg>
    )
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20">
      {(PATHS[name] ?? PATHS.check).map((d) => (
        <Path key={d} d={d} stroke={color} strokeWidth="1.5" fill="none" />
      ))}
    </Svg>
  )
}
