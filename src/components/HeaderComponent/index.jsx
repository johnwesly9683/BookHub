import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'
import { FiMenu } from 'react-icons/fi'
import { IoMdClose } from 'react-icons/io'
import './index.css'

const HeaderComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev)
  }

  const activePath = location.pathname

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <div className="nav-bar-large-container">
          <Link to="/">
            <img
              src="https://res.cloudinary.com/dvrha3skk/image/upload/v1779727348/Group_7731_jfqxuc.png"
              alt="website logo"
              className="website-logo"
            />
          </Link>
          <ul className="nav-menu">
            <li className="nav-menu-item">
              <Link
                to="/"
                className={`nav-link ${activePath === '/' ? 'active-link' : ''}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-menu-item">
              <Link
                to="/shelf"
                className={`nav-link ${activePath === '/shelf' ? 'active-link' : ''}`}
              >
                Bookshelves
              </Link>
            </li>
            <li className="nav-menu-item">
              <button
                type="button"
                className="logout-desktop-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>

        <div className="nav-bar-mobile-container">
          <div className="nav-bar-mobile-header">
            <Link to="/">
              <img
                src="https://assets.ccbp.in/frontend/react-js/book-hub-logo-img.png"
                alt="website logo"
                className="website-logo"
              />
            </Link>
            <button
              type="button"
              className="hamburger-btn"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <IoMdClose size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
          
          {isMenuOpen && (
            <ul className="nav-menu-mobile">
              <li className="nav-menu-item-mobile">
                <Link
                  to="/"
                  className={`nav-link ${activePath === '/' ? 'active-link' : ''}`}
                  onClick={toggleMenu}
                >
                  Home
                </Link>
              </li>
              <li className="nav-menu-item-mobile">
                <Link
                  to="/shelf"
                  className={`nav-link ${activePath === '/shelf' ? 'active-link' : ''}`}
                  onClick={toggleMenu}
                >
                  Bookshelves
                </Link>
              </li>
              <li className="nav-menu-item-mobile">
                <button
                  type="button"
                  className="logout-mobile-btn"
                  onClick={onClickLogout}
                >
                  Logout
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  )
}

export default HeaderComponent
