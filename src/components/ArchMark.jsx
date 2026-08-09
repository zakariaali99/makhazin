/**
 * The Makhazin gate mark, extracted as vector straight from the brand deck
 * (مخازن.pdf) — not a CSS approximation. Single even-odd path.
 *
 * `draw` renders it as an animatable outline instead of a solid fill, which the
 * preloader uses for the stroke-draw reveal.
 */

export const MARK_PATH =
  'M 245.81 277.90 L 303.11 277.90 C 300.99 272.12 298.81 268.34 296.68 264.64 C 290.92 254.67 286.84 246.08 286.84 226.28 L 286.84 80.25 C 286.84 60.45 290.92 51.86 296.68 41.89 C 298.81 38.19 300.99 34.41 303.11 28.62 L 37.76 28.62 C 39.88 34.41 42.06 38.20 44.20 41.89 C 49.95 51.86 54.03 60.45 54.03 80.25 L 54.03 226.28 C 54.03 246.07 49.95 254.67 44.20 264.64 C 42.06 268.33 39.88 272.12 37.76 277.90 L 95.05 277.90 L 95.05 186.90 C 95.05 145.34 128.87 111.52 170.43 111.52 C 212.00 111.52 245.81 145.34 245.81 186.90 L 245.81 277.90 M 340.87 306.53 L 217.19 306.53 L 217.19 186.90 C 217.19 161.12 196.21 140.15 170.43 140.15 C 144.65 140.15 123.68 161.12 123.68 186.90 L 123.68 306.53 L 0.00 306.53 L 7.85 277.67 C 11.61 263.82 15.93 256.34 19.40 250.33 C 23.27 243.63 25.40 239.94 25.40 226.28 L 25.40 80.25 C 25.40 66.59 23.27 62.90 19.40 56.20 C 15.93 50.19 11.61 42.71 7.85 28.85 L 0.00 0.00 L 340.87 0.00 L 333.02 28.85 C 329.26 42.71 324.94 50.19 321.47 56.20 C 317.60 62.90 315.46 66.59 315.46 80.25 L 315.46 226.28 C 315.46 239.94 317.60 243.63 321.47 250.33 C 324.94 256.34 329.26 263.82 333.02 277.67 L 340.87 306.53 Z'

/**
 * Decorative by default — every current usage sits next to a real text label,
 * so announcing the mark again would just duplicate it. Pass `label` on the
 * rare occasion the mark stands alone.
 */
export default function ArchMark({ className = '', draw = false, label, ...rest }) {
  return (
    <svg
      viewBox="0 0 340.87 306.53"
      className={className}
      role={label ? 'img' : 'presentation'}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      <path
        d={MARK_PATH}
        fillRule="evenodd"
        fill={draw ? 'none' : 'currentColor'}
        stroke={draw ? 'currentColor' : 'none'}
        strokeWidth={draw ? 3 : 0}
      />
    </svg>
  )
}
