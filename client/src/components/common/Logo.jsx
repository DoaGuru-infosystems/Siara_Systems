import React from 'react'
import { Link } from 'react-router-dom'

/**
 * Text-based wordmark logo:
 * "siarasystems", lowercase, separated by font weight (bold + regular).
 * Responsive, accessible, and theme-neutral matching the template styling.
 */
export const Logo = ({ light = false, className = '' }) => {
  return (
    <Link
      to="/"
      aria-label="Siarasystems Homepage"
      className={`d-inline-flex align-items-center text-decoration-none ${className}`}
      style={{ letterSpacing: '-0.03em', textTransform: 'lowercase' }}
    >
      <span
        style={{
          fontFamily: 'var(--td-ff-p, "Poppins", sans-serif)',
          fontSize: '25px',
          lineHeight: '1',
          color: light ? '#FFFFFF' : 'var(--td-common-black, #111)',
        }}
      >
        <span style={{ fontWeight: 800 }}>siara</span>
        <span style={{ fontWeight: 400, opacity: 0.88 }}>systems</span>
      </span>
    </Link>
  )
}

export default Logo
