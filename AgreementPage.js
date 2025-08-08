import React from 'react';
import { Link } from 'react-router-dom'; 
import './Age/age_style.css'; 
function AgreemenrPage() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/Practice">Back</Link>
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="28" max="100"></progress>
      </div>

      <div className="image_description">
        <img
          src="./Frame-12.webp"
          alt="Thumbs down photo"
          style={{ width: '200px' }}
        />
      </div>

      <div className="main_question">
        <p>Do you agree with the following statement?</p>
      </div>

      <div className="description_question">
        <p>“I don’t feel confident speaking in Spanish, even though I tried learning it before”</p>
      </div>

      <div className="options_mcq">
        <div className="option_div">
          <Link to="/NativeLanguage"><button className="option_button">Strongly Agree</button></Link>
        </div>
        <div className="option_div">
          <Link to="/NativeLanguage"><button className="option_button">Agree</button></Link>
        </div>
        <div className="option_div">
          <Link to="/NativeLanguage"><button className="option_button">Disagree</button></Link>
        </div>
        <div className="option_div">
          <Link to="/NativeLanguage"><button className="option_button">Strongly Disagree</button></Link>
        </div>
      </div>
    </div>
  );
}

export default AgreemenrPage;