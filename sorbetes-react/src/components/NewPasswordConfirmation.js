/* src/components/NewPasswordConfirmation.js */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NewPasswordConfirmation.css'; 

// Import the image
import signupImg from '../signup.png'; 

function NewPasswordConfirmation() {
    const navigate = useNavigate();

    const handleContinue = (e) => {
        e.preventDefault();
        // Redirect back to Login
        navigate('/login');
    };

    return (
        <div className="reset-success-container">
            <div className="left-pane">
                <img src={signupImg} alt="Sorbetes Branding" />
            </div>

            <div className="right-pane">
                
                <div className="content-wrapper">
                    <div className="icon-wrapper">
                        <i className="fa-solid fa-check"></i>
                    </div>

                    <h1>Password reset<br />successful</h1> 
                    
                    <p className="description">
                        You can now log in with your new password.
                    </p>

                    <form onSubmit={handleContinue}>
                        <button type="submit" className="btn-continue">Continue</button>
                    </form>
                </div>
                
            </div>
        </div>
    );
}

export default NewPasswordConfirmation;