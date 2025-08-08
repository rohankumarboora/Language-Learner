import React from 'react';
import './age_style.css'; 
import { Link } from 'react-router-dom'; 

const Age = () => {
  return (
    <div>
      <div className="heading_container">
        
        <Link to="/">Back</Link>
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>
      
      <div className="progress-container">
        <progress value="7" max="100"></progress>
      </div>

      <div className="image_description">
        <img src="./age.webp" alt="Finger pointing at a calendar" style={{ width: '200px' }} />
      </div>

      <div className="main_question">
        <p>What is your age?</p>
      </div>

      <div className="description_question">
        <p>This information will help our AI-tutor to personalize the best speaking topics for you.</p>
      </div>

      <div className="options_mcq">
        
        <div className="option_div">
          <Link to="/cur_Level"><button className="option_button">18 - 24 years</button></Link>
        </div>
        <div className="option_div">
          <Link to="/cur_Level"><button className="option_button">25 - 34 years</button></Link>
        </div>
        <div className="option_div">
          <Link to="/cur_Level"><button className="option_button">35 - 44 years</button></Link>
        </div>
        <div className="option_div">
          <Link to="/cur_Level"><button className="option_button">45 - 54 years</button></Link>
        </div>
        <div className="option_div">
          <Link to="/cur_Level"><button className="option_button">55 - 64 years</button></Link>
        </div>
        <div className="option_div">
          <Link to="/cur_Level"><button className="option_button">65+ years</button></Link>
        </div>
      </div>
    </div>
  );
};

export default Age;