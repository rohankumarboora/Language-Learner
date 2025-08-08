import React from 'react';
import './login.css'; 
import { Link } from 'react-router-dom'; 

const SignUp = () => {
  return (
    <div className="container">
      <input type="checkbox" id="check" />
      <div className="login form">
        <header>SignUp</header>
        <form action="#">
          <input type="text" placeholder="Enter your email" />
          <input type="password" placeholder="Enter your password" />
          <input type="password" placeholder="Confirm your password" />
          <input type="button" className="button" value="SignUp" />
        </form>
        <div className="signup">
          <span className="signup-text">Already have an account?
            <Link to="/LoginForm">Login</Link> 
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignUp;