import { useState } from 'react'

function Navbar() {
  const [open, setOpen] = useState(false)

  const links = ['About', 'Projects', 'Skills', 'Resume', 'Contact']

  return (
    <nav className="navbar">
      <div className="container">
        <a href="#hero" className="brand">Aayush<span>.</span></a>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span></span><span></span><span></span>
        </button>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
