import React from 'react';
import { Link } from 'react-router-dom'; 
import './age_style.css'; 
function TimePerDay() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/Level">Back</Link>
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>
      <div className="progress-container">
        <progress value="95" max="100"></progress>
      </div>
      <div className="image_description">
        <img
          src="./Frame-16.webp"
          alt="clock ticking"
          style={{ width: '200px' }}
        />
      </div>
      <div className="main_question">
        <p>How much time per day can you spend speaking Spanish?</p>
      </div>

      <div className="options_mcq">
        <div className="option_div">
          <Link to="/Plan"><button className="option_button">🕰 10 - 15 Minutes</button></Link>
        </div>
        <div className="option_div">
          <Link to="/Plan"><button className="option_button">⏰ 30 - 60 Minutes</button></Link>
        </div>
        <div className="option_div">
          <Link to="/Plan"><button className="option_button">⏲ 1 hour</button></Link>
        </div>
        <div className="option_div">
          <Link to="/Plan"><button className="option_button">⌚️ More than 1 hour</button></Link>
        </div>
      </div>
    </div>
  );
}

export default TimePerDay;