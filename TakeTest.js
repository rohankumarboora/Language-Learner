import React from 'react';
import { Link } from 'react-router-dom'; 
import './age_style.css'; 

function TakeTest() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/Frequency">Back</Link> 
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="63" max="100"></progress>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
        <div style={{ width: '500px', marginRight: '100px' }}>
          <div className="main_question" style={{ marginTop: '40px' }}>
            <p style={{ fontSize: '25px' }}>Take the test!</p>
          </div>
          <div className="main_question">
            <p style={{ fontSize: '20px', fontWeight: 'lighter', width: '400px' }}>
              We’ll find gaps in your Spanish and create a personalized learning
              plan for you so you can improve your language skills!
            </p>
          </div>
        </div>
        <div style={{ width: '300px', marginLeft: '100px' }}>
          <img src="./take_test.webp" alt="finger pointing at a test" />
        </div>
      </div>

      <div className="option_div" style={{ marginTop: '50px' }}>
        <Link to="/Quiz"> 
          <button className="confirm_button">Confirm</button>
        </Link>
      </div>
    </div>
  );
}

export default TakeTest;