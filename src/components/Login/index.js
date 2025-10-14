import {Component} from 'react'

import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', showError: false, errorMsg: ''}

  enterUsername = evt => {
    this.setState({username: evt.target.value})
  }

  enterPassword = evt => {
    this.setState({password: evt.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showError: true, errorMsg})
  }

  submitForm = async evt => {
    evt.preventDefault()
    const {username, password} = this.state

    const apiUrl = 'https://apis.ccbp.in/login'
    const loginDetails = {
      username,
      password,
    }
    const method = {
      method: 'POST',
      body: JSON.stringify(loginDetails),
    }
    const response = await fetch(apiUrl, method)
    const data = await response.json()

    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, showError, errorMsg} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-bg">
        <form className="login-form" onSubmit={this.submitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="login-logo"
          />
          <div>
            <label htmlFor="username">USERNAME</label>
            <input
              className="login-input"
              id="username"
              type="text"
              onChange={this.enterUsername}
              value={username}
            />
          </div>
          <div>
            <label htmlFor="password">PASSWORD</label>
            <input
              className="login-input"
              id="password"
              type="password"
              onChange={this.enterPassword}
              value={password}
            />
          </div>
          <div className="login-error">
            <button className="same-btn" type="submit">
              Login
            </button>
            <p className="error-msg">{showError ? `*${errorMsg}` : ''}</p>
          </div>
        </form>
      </div>
    )
  }
}

export default Login
