import React from 'react';
import './Course.css'; 

const Course = () => {
  return (
    <div className="course-container">
      <header className="heading_container">
        <h1 className="heading">LanguageLeap</h1>
      </header>

      <main className="container">
        <section className="buttons-section">
          <button className="section_button"> LEARN</button>
          <button className="section_button"> SHOP</button>
          <button className="section_button"> PROFILE</button>
          <button className="section_button"> MORE</button>
        </section>

        <section className="course-sections">
          <CourseSection
            title="Section 1"
            status="Completed"
            actionText="REVIEW"
            hasReview={true} 
          />
          <CourseSection
            title="Section 2"
            progress={60}
            actionText="CONTINUE"
            actionLink="/quiz_1_index.html" // Assuming correct link
          />
          <CourseSection title="Section 3" progress={0} actionText="CONTINUE" />
          <CourseSection title="Section 4" progress={0} actionText="CONTINUE" />
        </section>

        <section className="todo-streak">
          <ToDoList title="To Do List" message="Nothing left for today" />
          <DailyStreak daysStreaked={10} xpEarned={10} />
        </section>
      </main>
    </div>
  );
};

const CourseSection = ({ title, status, progress, actionText, actionLink, hasReview }) => {
  return (
    <div className="course-section">
      <div className="section-details">
        <h4>See Details</h4>
        <h3>{title}</h3>
        {status && <div className="status">{status}</div>}
        {progress && (
          <div className="progress-container">
            <progress className="progress-bar" value={progress} max="100" />
          </div>
        )}
      </div>
      <div className="section-actions">
        {hasReview ? (
          <button className="action-button">REVIEW</button>
        ) : (
          <a href={actionLink}>
            <button className="continue-button">{actionText}</button>
          </a>
        )}
      </div>
    </div>
  );
};

const ToDoList = ({ title, message }) => {
  return (
    <div className="todo-list">
      <h2>{title}</h2>
      <div className="todo-text">{message}</div>
    </div>
  );
};

const DailyStreak = ({ daysStreaked, xpEarned }) => {
  return (
    <div className="daily-streak">
      <h2>Daily Streak</h2>
      <div className="streak-details">
        <img src="../2b5a211d830a24fab92e291d50f65d1d.svg" alt="bolt" />
        <div className="progress-container1">
          <progress className="progress-bar" value={daysStreaked} max="100" />
        </div>
        <br />
        <b>Earn {xpEarned} XP</b>
      </div>
    </div>
  );
};

export default Course;