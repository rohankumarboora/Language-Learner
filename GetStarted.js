import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import './styles.css'; 
function GetStarted() {
    const [email, setEmail] = useState('');
    const history = useHistory();

    const validateEmail = () => {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(email)) {
            alert("Please enter a valid email address.");
        } else {
            
            history.push("/Duol/Duol.html");
        }
    };

    return (
        <div>
            <div className="heading_container">
                <div className="heading_site">
                    <h1>LanguageLeap</h1>
                </div>
            </div>

            <div className="image_description">
                <img src="./login.svg" alt="Finger pointing at a calendar" style={{ width: '200px' }} />
            </div>

            <div className="heading_1">
                <p className="heading_1_content">We have created a speaking plan to improve your Spanish skills</p>
            </div>

            <div className="description_1">
                <p className="description_1_content" style={{ margin: 0 }}>Where should we send your plan? Enter your email address:</p>
            </div>

            <div className="email_entry">
                <input
                    type="text"
                    placeholder="example@email.com"
                    required
                    id="form_email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
            </div>

            <div className="button_grid">
                <button onClick={validateEmail}>Confirm</button>
            </div>
        </div>
    );
}

export default GetStarted;