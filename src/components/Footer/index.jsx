import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'
import './index.css'

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="social-icons-container">
        <button type="button" className="social-button" aria-label="Google">
          <FaGoogle className="social-icon" />
        </button>
        <button type="button" className="social-button" aria-label="Twitter">
          <FaTwitter className="social-icon" />
        </button>
        <button type="button" className="social-button" aria-label="Instagram">
          <FaInstagram className="social-icon" />
        </button>
        <button type="button" className="social-button" aria-label="Youtube">
          <FaYoutube className="social-icon" />
        </button>
      </div>
      <p className="contact-us-text">Contact Us</p>
    </footer>
  )
}

export default Footer
