import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Age/age_style.css'; 

function Frequency() {
  const [selectedOptions, setSelectedOptions] = useState(new Set());

  const toggleOption = (option) => {
    const newOptions = new Set(selectedOptions);
    if (newOptions.has(option)) {
      newOptions.delete(option);
    } else {
      newOptions.add(option);
    }
    setSelectedOptions(newOptions);
  };

  return (
    <div>
      <div className="heading_container">
        <Link to="/ActiveLearner">Back</Link>
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="56" max="100"></progress>
      </div>

      <div className="image_description">
        <img
          src="often_use.png"
          alt="Person looking at a laptop"
          style={{ width: '200px' }}
        />
      </div>

      <div className="main_question">
        <p>How frequently do you use Spanish in your daily life?</p>
      </div>

      <div className="description_question">
        <p>You can choose more than 1 option</p>
      </div>

      <div className="two_columns">
        <div className="left_aligned">
          {[
            { text: "🌐 I talk to my Spanish relatives/friends", key: 'relatives' },
            { text: "🎵 I listen to music in Spanish", key: 'music' },
            { text: "💻 I use Spanish for work", key: 'work' }
          ].map(option => (
            <div className="option_div" key={option.key}>
              <button
                className={option_button ${selectedOptions.has(option.key) ? 'selected' : ''}}
                onClick={() => toggleOption(option.key)}
              >
                {option.text}
              </button>
            </div>
          ))}
        </div>
        <div className="right_aligned">
          {[
            { text: "🏠 I live in Spanish speaking country", key: 'country' },
            { text: "📰 I watch news in Spanish", key: 'news' },
            { text: "❌ I don't use Spanish at all", key: 'none' }
          ].map(option => (
            <div className="option_div" key={option.key}>
              <button
                className={option_button ${selectedOptions.has(option.key) ? 'selected' : ''}}
                onClick={() => toggleOption(option.key)}
              >
                {option.text}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="option_div">
        <Link to="/TakeTest"><button className="confirm_button">Confirm</button></Link>
      </div>
    </div>
  );
}
export default Frequency;