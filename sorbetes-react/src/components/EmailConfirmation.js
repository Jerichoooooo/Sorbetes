/* src/components/EmailConfirmation.js */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './EmailConfirmation.css'; 
import signupImg from '../signup.png'; 

function EmailConfirmation() {
    const navigate = useNavigate();

    const handleContinue = (e) => {
        e.preventDefault();
        // Redirects to the New Password page
        navigate('/new-password');
    };

    return (
        <div className="email-conf-container">
            <div className="left-pane">
                <img src={signupImg} alt="Sorbetes Branding" />
            </div>

            <div className="right-pane">
                <div className="content-wrapper">
                    <div className="icon-wrapper">
                        <i className="fa-solid fa-check"></i>
                    </div>

                    <h1>E-mail successfully sent</h1>
                    
                    <p className="description">
                        A secure reset link has been delivered to your email address.
                    </p>

                    <form onSubmit={handleContinue}>
                        <button type="submit" className="btn-continue">Continue</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EmailConfirmation;