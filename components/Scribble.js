/* ─── SCRIBBLE — handwritten margin notes ───
   Authentic Surinder Sir handwriting annotations across the site. Zero JS. */

const COLORS = {
  gold: 'var(--accent-light, #F5D76E)',
  ink: '#3B3325',
  red: '#E05C42',
  gray: '#93A0B0',
}

const SIZES = { sm: '1rem', base: '1.2rem', lg: '1.5rem' }

export default function Scribble({
  children,
  color = 'gold',
  rotate = -2,
  size = 'base',
  className = '',
}) {
  return (
    <span
      className={`inline-block ${className}`}
      style={{
        fontFamily: "var(--font-pen, 'Surinder Sir Hand', cursive)",
        fontWeight: 400,
        letterSpacing: '0.015em',
        color: COLORS[color] || COLORS.gold,
        fontSize: SIZES[size] || SIZES.base,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      {children}
    </span>
  )
}
