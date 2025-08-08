import React from 'react';
import { Link } from 'react-router-dom'; 
import './Age/age_style.css'; 

function Level() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/GoodJob">Back</Link> 
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="87" max="100"></progress>
      </div>

      <div className="image_description">
        <img
          src="./Frame-2.png"
          alt="Person looking at a globe"
          style={{ width: '200px' }}
        />
      </div>

      <div className="main_question">
        <p>What level of Spanish are you hoping to achieve?</p>
      </div>

      <div className="options_mcq">
        <div className="option_div">
          <button className="option_button">🌱 Elementary</button>
        </div>
        <div className="option_div">
          <button className="option_button">📚 Intermediate</button>
        </div>
        <div className="option_div">
          <button className="option_button">🌟 Advanced</button>
        </div>
        <div className="option_div">
          <button className="option_button">🎖 Proficient</button>
        </div>
      </div>

      <div className="option_div">
        <Link to="/TimePerDay"><button className="confirm_button">Confirm</button></Link> {/* Adjust link as necessary */}
      </div>
    </div>
  );
}

export default Level;