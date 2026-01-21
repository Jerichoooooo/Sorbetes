import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterS3.css'; 

// Import the image from the src folder
import signupImg from '../signup.png'; 

function RegisterS3() {
    const navigate = useNavigate();
    
    // State for password visibility
    const [passwordVisible, setPasswordVisible] = useState(false);

    const togglePassword = () => {
        setPasswordVisible(!passwordVisible);
    };

    const handleRegister = (e) => {
        e.preventDefault();
        // Here you would normally send data to your backend
        // For now, we redirect back to Login to finish the flow
        navigate('/login'); 
    };

    return (
        <div className="register-s3-container">
            {/* Left Pane: Fixed Image */}
            <div className="left-pane">
                <img src={signupImg} alt="Sorbetes Registration" />
            </div>

            {/* Right Pane: Form Section */}
            <div className="right-pane">
                
                <div className="header-section">
                    <h1>Sign up</h1>
                    <p className="subtitle">Fresh drops, just a click away.</p>
                </div>

                {/* Stepper (Progress Bar) */}
                <div className="stepper-wrapper">
                    <div className="progress-line"></div>
                    
                    <div className="step-item step-inactive">
                        <div className="step-circle">1</div>
                        <div className="step-label">Basic Info</div>
                    </div>

                    <div className="step-item step-inactive">
                        <div className="step-circle">2</div>
                        <div className="step-label">Set up address</div>
                    </div>

                    <div className="step-item step-active">
                        <div className="step-circle">3</div>
                        <div className="step-label">Account Credentials</div>
                    </div>
                </div>

                {/* Main Form Area */}
                <div className="form-section">
                    <div className="section-title">
                        <div className="circle-number">3</div>
                        <h3>Account Credentials</h3>
                    </div>
                    <span className="required-warning">* All contact fields are required</span>
                    
                    <p className="form-desc">
                        Almost done! Secure your account so your orders and favorites stay safe
                    </p>

                    <form onSubmit={handleRegister}> 
                        
                        <div className="input-group">
                            <label>* Username</label>
                            <input type="text" className="input-field" placeholder="Enter your preferred username" required />
                        </div>

                        <div className="input-group">
                            <label>* Password</label>
                            <div className="password-wrapper">
                                <input 
                                    type={passwordVisible ? "text" : "password"} 
                                    className="input-field" 
                                    id="password" 
                                    placeholder="Enter your password" 
                                    required 
                                />
                                <i 
                                    className={`fa-regular ${passwordVisible ? "fa-eye-slash" : "fa-eye"} toggle-password`}
                                    onClick={togglePassword}
                                ></i>
                            </div>
                        </div>

                        <div className="input-group">
                            <label>* Confirm Password</label>
                            <input type="password" className="input-field" placeholder="Re-enter password" required />
                        </div>

                        <button type="submit" className="btn-start">Let’s start</button>
                    </form>

                </div> 
            </div>
        </div>
    );
}

export default RegisterS3;