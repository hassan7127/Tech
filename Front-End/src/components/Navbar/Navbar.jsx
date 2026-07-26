import './navbar.css'
import logo from '../../assets/logo.svg'
import { NavLink, Link } from "react-router-dom"
import { useState } from "react"
import Button from '../../components/Button/Button'

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)

  // FIX: close both menu + dropdown
  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
    setPagesOpen(false)
  }

  // optional cleaner handler (used below)
  const closeMenu = () => {
    setMenuOpen(false)
    setPagesOpen(false)
  }

  return (
    <nav>
      <img src={logo} alt='logo' className='nav_logo'/>

      {/* Hamburger */}
      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>

      <ul className={menuOpen ? "active" : ""}>
        
        <li>
          <NavLink to='/' onClick={closeMenu}>Home</NavLink>
        </li>

        <li>
          <NavLink to='/about' onClick={closeMenu}>About</NavLink>
        </li>

        <li>
          <NavLink to='/services' onClick={closeMenu}>Services</NavLink>
        </li>

        {/* Pages */}
        <li 
          className="pages"
          onClick={() => setPagesOpen(!pagesOpen)}
        >
          <span>Pages ▾</span>

          <ul className={`dropdown ${pagesOpen ? "show" : ""}`}>
            <li>
              <NavLink to='/blog' onClick={closeMenu}>Blog</NavLink>
            </li>
            <li>
              <NavLink to='/our_team' onClick={closeMenu}>Our Team</NavLink>
            </li>
          </ul>
        </li>

        <li>
          <NavLink to='/case_study' onClick={closeMenu}>Case Study</NavLink>
        </li>

        <li>
          <NavLink to='/contact' onClick={closeMenu}>Contact</NavLink>
        </li>

      </ul>

      <Link to='/contact' onClick={closeMenu}>
        <Button style={{width:'155px'}} text='Get A Quote'/>
      </Link>

    </nav>
  )
}

export default Navbar