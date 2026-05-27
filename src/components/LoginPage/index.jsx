import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)
  
  const navigate = useNavigate()
  
  // If already logged in, redirect to home
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onChangeUsername = (event) => {
    setUsername(event.target.value)
  }

  const onChangePassword = (event) => {
    setPassword(event.target.value)
  }

  const onSubmitSuccess = (jwtToken) => {
    Cookies.set('jwt_token', jwtToken, { expires: 30 })
    navigate('/', { replace: true })
  }

  const onSubmitFailure = (errorMsg) => {
    setShowError(true)
    setErrorMsg(errorMsg)
  }

  const onSubmitForm = async (event) => {
    event.preventDefault()
    const userDetails = { username, password }
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg)
      }
    } catch {
      onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="login-route-container">
      <div className="login-card-container">
        <div className="login-image-container">
          <img
            src="https://res.cloudinary.com/dvrha3skk/image/upload/v1779727198/Rectangle_1467_ywpmak.png"
            alt="website login"
            className="login-image"
          />
        </div>
        <div className="login-form-container">
          <form className="form-container" onSubmit={onSubmitForm}>
            <div className="logo-container">
              <img
                src="https://res.cloudinary.com/dvrha3skk/image/upload/v1779727348/Group_7731_jfqxuc.png"
                alt="login website logo"
                className="login-website-logo"
              />
            </div>
            <div className="input-container">
              <label className="input-label" htmlFor="username">
                Username*
              </label>
              <input
                type="text"
                id="username"
                className="username-input-field"
                value={username}
                onChange={onChangeUsername}
                placeholder="Username"
              />
            </div>
            <div className="input-container">
              <label className="input-label" htmlFor="password">
                Password*
              </label>
              <input
                type="password"
                id="password"
                className="password-input-field"
                value={password}
                onChange={onChangePassword}
                placeholder="Password"
              />
            </div>
            {showError && <p className="error-message">{errorMsg}</p>}
            <button type="submit" className="login-button">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
