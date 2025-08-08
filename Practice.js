import React from 'react';
import { Link } from 'react-router-dom'; 
import './age_style.css'; 

function Practice() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/cur_Level">Back</Link> 
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="21" max="100"></progress>
      </div>

      <div className="image_description">
        <img src="./Frame-15.webp" alt="calendar" style={{ width: '200px' }} />
      </div>

      <div className="main_question">
        <p>How often do you want to practice Spanish?</p>
      </div>

      <div className="options_mcq">
        <div className="option_div">
          <Link to="/AgreemenrPage"><button className="option_button">🙏🏻 2 times a day</button></Link>
        </div>
        <div className="option_div">
          <Link to="/AgreemenrPage"><button className="option_button">🌞 Daily</button></Link>
        </div>
        <div className="option_div">
          <Link to="/AgreemenrPage"><button className="option_button">🚀 Weekly</button></Link>
        </div>
        <div className="option_div">
          <Link to="/AgreemenrPage"><button className="option_button">💤 Once a month</button></Link>
        </div>
      </div>
    </div>
  );
}

export default Practice;