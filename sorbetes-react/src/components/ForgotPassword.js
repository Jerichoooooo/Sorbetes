import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ForgotPassword.css'; 

// Import image (Check if path is correct for your project)
import signupImg from '../signup.png'; 

function ForgotPassword() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Redirect to Email Confirmation page
        navigate('/email-confirmation');
    };

    return (
        <div className="forgot-container">
            {/* Left Pane */}
            <div className="left-pane">
                <img src={signupImg} alt="Sorbetes Branding" />
            </div>

            {/* Right Pane */}
            <div className="right-pane">
                
                <div className="back-nav">
                    {/* Link back to Login */}
                    <Link to="/login" className="back-btn">
                        <i className="fa-solid fa-arrow-left"></i>
                    </Link>
                </div>

                <div className="content-wrapper">
                    <h1>Forgot your password?</h1>
                    <p className="description">
                        Provide your email and we'll send you instructions to reset your password.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input type="email" className="input-field" placeholder="Enter your e-mail" required />
                        </div>

                        <button type="submit" className="btn-send">Send</button>
                    </form>
                </div>
                
            </div>
        </div>
    );
}

export default ForgotPassword;