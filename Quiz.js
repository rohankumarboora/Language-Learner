import React, { useState } from 'react';
import './Quix.css'; // Make sure the path to your CSS file is correct

function Quiz() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);
  const correctAnswers = { q1: 'A', q2: 'D', q3: 'B', q4: 'C', q5: 'B' };

  const handleAnswerChange = (question, answer) => {
    setSelectedAnswers(prev => ({ ...prev, [question]: answer }));
  };

  const calculateScore = () => {
    let newScore = 0;
    Object.keys(selectedAnswers).forEach(question => {
      if (selectedAnswers[question] === correctAnswers[question]) {
        newScore += 1;
      }
    });
    setScore(newScore);
  };

  const nextpage = () => {
    window.location.href = "../Good_job.html"; // Consider using React Router for navigation in React apps
  };

  return (
    <div>
      <div className="heading_container">
        <a href="../Take_test.html">Back</a>
        <div className="heading_site">
          <h1>LanguageLeap</h1>
        </div>
      </div>

      <div className="progress-container">
        <progress value="70" max="100"></progress>
      </div>

      <div className="main_question">
        <p>Spanish Quiz</p>
      </div>

      {[1, 2, 3, 4, 5].map((num) => (
        <div className="options_mcq" key={num}>
          <div className="option_div">
            <div>
              <label htmlFor={q${num}}>Question {num}</label><br /><br />
              {['A', 'B', 'C', 'D'].map(letter => (
                <React.Fragment key={letter}>
                  <input
                    type="radio"
                    id={q${num}${letter.toLowerCase()}}
                    name={q${num}}
                    value={letter}
                    checked={selectedAnswers[q${num}] === letter}
                    onChange={() => handleAnswerChange(q${num}, letter)}
                  />
                  {letter} <br />
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      ))}

      <div className="option_div">
        <button className="confirm_button" onClick={calculateScore}>Submit</button>
      </div>
      {score !== null && <div id="result">Your score is: {score} out of 5</div>}
      {score !== null && (
        <div className="option_div">
          <button className="confirm_button" onClick={nextpage}>Next</button>
        </div>
      )}
    </div>
  );
}

export default Quiz;