import {withRouter, Link} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const getLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav>
      <ul className="header-bg">
        <li>
          <Link to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
          </Link>
        </li>
        <li className="link-items">
          <Link className="header-link" to="/">
            <p>Home</p>
          </Link>
          <Link className="header-link" to="/jobs">
            <p>Jobs</p>
          </Link>
        </li>
        <li>
          <button className="same-btn" type="button" onClick={getLogout}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Header)
