import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterS2.css'; 

// Import the image from the src folder
import signupImg from '../signup.png'; 

function RegisterS2() {
    const navigate = useNavigate();

    const handleNext = (e) => {
        e.preventDefault();
        // Go to Step 3
        navigate('/register_s3'); 
    };

    return (
        <div className="register-s2-container">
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

                    <div className="step-item step-active">
                        <div className="step-circle">2</div>
                        <div className="step-label">Set up address</div>
                    </div>

                    <div className="step-item step-future">
                        <div className="step-circle">3</div>
                        <div className="step-label">Account Credentials</div>
                    </div>
                </div>

                {/* Main Form Area */}
                <div className="form-section">
                    <div className="section-title">
                        <div className="circle-number">2</div>
                        <h3>Set up address</h3>
                    </div>
                    <span className="required-warning">* All contact fields are required</span>
                    
                    <p className="form-desc">
                        Where should we send your gear? Just a few details and you’ll be ready to shop.
                    </p>

                    <form onSubmit={handleNext}>
                        
                        <div className="input-group">
                            <label>* Street</label>
                            <input type="text" className="input-field" placeholder="Enter your street" required />
                        </div>

                        {/* Split Row for City and Postal Code */}
                        <div className="form-row">
                            <div className="input-group col-half">
                                <label>* City</label>
                                <input type="text" className="input-field" placeholder="Enter your city" required />
                            </div>

                            <div className="input-group col-half">
                                <label>* Postal Code</label>
                                <input type="text" className="input-field" placeholder="Enter your postal code" required />
                            </div>
                        </div>

                        <button type="submit" className="btn-next">Next</button>
                    </form>

                </div> 
            </div>
        </div>
    );
}

export default RegisterS2;