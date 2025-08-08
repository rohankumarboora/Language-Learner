import React from 'react';
import { Link } from 'react-router-dom'; 
import './Age/age_style.css'; 

function GoodJob() {
  return (
    <div>
      <div className="heading_container">
        <Link to="/Quiz/Quiz">Back</Link> 
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="77" max="100"></progress>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
        <div style={{ width: '300px', marginRight: '100px' }}>
          <img src="./good_job.webp" alt="graduated girl reading" />
        </div>

        <div style={{ width: '500px', marginLeft: '100px' }}>
          <div className="main_question" style={{ marginTop: '40px' }}>
            <p style={{ fontSize: '25px' }}>Good Job!</p>
          </div>
          <div className="main_question">
            <p style={{ fontSize: '20px', fontWeight: 'lighter', width: '400px' }}>
              Just a bit more and your personal Spanish language AI tutor will be
              ready to help you improve
            </p>
          </div>
        </div>
      </div>

      <div className="option_div" style={{ marginTop: '50px' }}>
        <Link to="/Level"><button className="confirm_button">Yay!</button></Link>
      </div>
    </div>
  );
}

export default GoodJob;