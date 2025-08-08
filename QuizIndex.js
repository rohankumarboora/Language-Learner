import React from 'react';
import './age_style.css';
import { Link } from 'react-router-dom';  
function QuizIndex() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/Course">Back</Link>
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <hr /> 

      <div className="image_description">
        <img
          src="./often_use.png"
          alt="Question based photo"
          style={{ width: '200px' }}
        />
      </div>

      <div className="main_question">
        <p>What is the correct phrase for Good Morning?</p>
      </div>

      <div className="options_mcq">
        <div className="option_div">
          <button className="option_button">Buenas Noches</button>
        </div>
        <div className="option_div">
          <button className="option_button">Buenas Tardes</button>
        </div>
        <div className="option_div">
          <button className="option_button">Buenos Dias</button>
        </div>
        <div className="option_div">
          <button className="option_button">Medio Dia</button>
        </div>
      </div>
    </div>
  );
}
export default QuizIndex;