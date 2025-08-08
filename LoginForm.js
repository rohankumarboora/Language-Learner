import React from 'react';
import './login.css'; 
import { Link } from 'react-router-dom'; 
const LoginForm = () => {
  return (
    <div className="login-container">
      <div className="login-form">
        <header>Login</header>
        <form>
          <input type="text" placeholder="Enter your email" />
          <input type="password" placeholder="Enter your password" />
          
          <Link to="/forgot-password" className="forgot-password-link">Forgot password?</Link>
          <button type="button" className="login-button">
            Login
          </button>
        </form>
        <div className="signup-link">
          Don't have an account?
          
          <Link to="/SignUp">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;