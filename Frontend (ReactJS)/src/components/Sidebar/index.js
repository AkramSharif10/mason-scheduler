import './index.scss'
import MasonLogo from '../../assets/Mason_Logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHome,
  faUser,
  faEnvelope,
  faCalendarAlt,
} from '@fortawesome/free-solid-svg-icons'
import {
  faLinkedin,
  faGithub,
} from '@fortawesome/free-brands-svg-icons'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="nav-bar">
      <NavLink className="logo" to="/">
        <img src={MasonLogo} alt="Mason Logo" />
      </NavLink>
      <p className='sub-logo'> Mason Scheduler </p>
      <nav>
        <NavLink exact="true" activeclassname="active" to="/">
          <FontAwesomeIcon icon={faHome} color="#FFC72C" />
        </NavLink>
        <NavLink activeclassname="active" className="about-link" to="/about">
          <FontAwesomeIcon icon={faUser} color="#FFC72C" />
        </NavLink>
        <NavLink activeclassname="active" className="schedule-link" to="/schedule">
          <FontAwesomeIcon icon={faCalendarAlt} color="#FFC72C" />
        </NavLink>
        <NavLink activeclassname="active" className="contact-link" to="/contact">
          <FontAwesomeIcon icon={faEnvelope} color="#FFC72C" />
        </NavLink>
      </nav>
      <ul>
        {/* Social Links */}
        <li>
          <a
            href="https://www.linkedin.com/in/akram-sharif/" // Your LinkedIn
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon
              icon={faLinkedin}
              color="#FFC72C" // Changed color to Mason Gold
              className="anchor-icon"
            />
          </a>
        </li>
        <li>
          <a
            href="https://github.com/AkramSharif10" // Your GitHub
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon
              icon={faGithub}
              color="#FFC72C" // Changed color to Mason Gold
              className="anchor-icon"
            />
          </a>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar