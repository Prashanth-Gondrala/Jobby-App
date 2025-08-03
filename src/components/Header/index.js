import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import {IoHomeOutline} from 'react-icons/io5'
import {MdWork} from 'react-icons/md'
import {FiLogOut} from 'react-icons/fi'

import './index.css'

const Header = props => {
  const onClickLogOut = () => {
    const {history} = props

    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <div className="header-container">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="header-logo-image"
        />
      </Link>
      <div className="icons-container">
        <Link to="/">
          <button className="icon-buttons" type="button">
            <IoHomeOutline className="icon" />
          </button>
        </Link>
        <Link to="/jobs">
          <button className="icon-buttons" type="button">
            <MdWork className="icon" />
          </button>
        </Link>
        <button className="icon-buttons" type="button" onClick={onClickLogOut}>
          <FiLogOut className="icon" />
        </button>
      </div>
      <ul className="links-container">
        <Link to="/" className="link-item">
          <li>Home</li>
        </Link>
        <Link to="/jobs" className="link-item">
          <li>Jobs</li>
        </Link>
      </ul>
      <button className="logout-button" type="button" onClick={onClickLogOut}>
        Logout
      </button>
    </div>
  )
}

export default withRouter(Header)
