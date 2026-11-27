import { NavLink } from 'react-router-dom'

// active prop: 'home' | 'about' | 'content' | 'you'
export default function Header({ active, isHome = false }) {
  return (
    <header className={`header${isHome ? ' home' : ''}`}>
      <div className="inner_header">
        <div className="logo_container">
          <h1>Our<span>Site</span></h1>
        </div>
        <ul className="navigation">
          <li>
            <NavLink to="/home" className={active === 'home' ? 'active' : ''}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={active === 'about' ? 'active' : ''}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/content" className={active === 'content' ? 'active' : ''}>
              Content
            </NavLink>
          </li>
          <li>
            <NavLink to="/you" className={active === 'you' ? 'active' : ''}>
              You
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  )
}
