import React from 'react';
import './age_style.css';
import { Link } from 'react-router-dom';
function ActiveLearner() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/NativeLanguage">Back</Link> 
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="42" max="100"></progress>
      </div>

      <div className="image_description">
        <img src="./spanish_learning.png" alt="Girl learning Spanish" style={{ width: '200px' }} />
      </div>

      <div className="main_question">
        <p>Are you an active learner when it comes to Spanish?</p>
      </div>

      <div className="options_mcq">
        <div className="option_div">
          <Link to="/NeedWork">
            <button className="option_button">
              Casual - I study occasionally and learn new words from time to time
            </button>
          </Link>
        </div>
        <div className="option_div">
          <Link to="/NeedWork">
            <button className="option_button">
              Consistent - I try to learn something new every day and practice grammar regularly
            </button>
          </Link>
        </div>
        <div className="option_div">
          <Link to="/NeedWork">
            <button className="option_button">
              Dedicated - I actively seek out opportunities to improve and practice regularly
            </button>
          </Link>
        </div>
        <div className="option_div">
          <Link to="/NeedWork">
            <button className="option_button">
              Expert - I am confident in Spanish and continuously strive to improve
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ActiveLearner;