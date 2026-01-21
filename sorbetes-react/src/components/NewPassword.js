/* src/components/NewPassword.js */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NewPassword.css'; 

// Import the image
import signupImg from '../signup.png'; 

function NewPassword() {
    const navigate = useNavigate();
    
    // State for password visibility
    const [passwordVisible, setPasswordVisible] = useState(false);

    const togglePassword = () => {
        setPasswordVisible(!passwordVisible);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Password reset logic would go here
        alert("Password successfully changed!");
        navigate('/login'); // Return to login page
    };

    return (
        <div className="new-pass-container">
            <div className="left-pane">
                <img src={signupImg} alt="Sorbetes Branding" />
            </div>

            <div className="right-pane">
                
                <div className="content-wrapper">
                    <h1>Create your<br />new password</h1>
                    <p className="description">
                        Enter your new password below to complete the reset process.
                    </p>

                    <form onSubmit={handleSubmit}>
                        
                        <div className="input-group">
                            <label>New password</label>
                            <div className="password-wrapper">
                                <input 
                                    type={passwordVisible ? "text" : "password"} 
                                    className="input-field" 
                                    placeholder="Enter new password" 
                                    required 
                                />
                                <i 
                                    className={`fa-regular ${passwordVisible ? "fa-eye-slash" : "fa-eye"} toggle-password`}
                                    onClick={togglePassword}
                                ></i>
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Confirm new password</label>
                            <input type="password" className="input-field" placeholder="Re-enter new password" required />
                        </div>

                        <button type="submit" className="btn-submit">Submit</button>
                    </form>
                </div>
                
            </div>
        </div>
    );
}

export default NewPassword;