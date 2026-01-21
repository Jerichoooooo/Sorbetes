import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterS1.css'; 
import signupImg from '../signup.png'; 

function RegisterS1() {
    const navigate = useNavigate();

    const handleNext = (e) => {
        e.preventDefault();
        // Proceed to Step 2
        navigate('/register_s2'); 
    };

    return (
        <div className="register-s1-container">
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

                {/* Stepper Navigation */}
                <div className="stepper-wrapper">
                    <div className="progress-line"></div>
                    
                    <div className="step-item step-active">
                        <div className="step-circle">1</div>
                        <div className="step-label">Basic Info</div>
                    </div>

                    <div className="step-item step-inactive">
                        <div className="step-circle">2</div>
                        <div className="step-label">Set up address</div>
                    </div>

                    <div className="step-item step-inactive">
                        <div className="step-circle">3</div>
                        <div className="step-label">Account Credentials</div>
                    </div>
                </div>

                {/* Main Form Area */}
                <div className="form-section">
                    <div className="section-title">
                        <div className="circle-number">1</div>
                        <h3>Basic Info</h3>
                    </div>
                    <span className="required-warning">* All contact fields are required</span>
                    
                    <p className="form-desc">
                        We just need a few details to get you started. Soon, you’ll be ready to explore and shop with us.
                    </p>

                    <form onSubmit={handleNext}>
                        <div className="input-group">
                            <label>* Business Name</label>
                            <input type="text" className="input-field" placeholder="Enter your business name" required />
                        </div>

                        <div className="input-group">
                            <label>* Business e-mail</label>
                            <input type="email" className="input-field" placeholder="Enter your business e-mail" required />
                        </div>

                        {/* Split Row for Contact Person & Number */}
                        <div className="form-row">
                            <div className="input-group col-half">
                                <label>* Contact Person</label>
                                <input type="text" className="input-field" placeholder="Enter contact person" required />
                            </div>

                            <div className="input-group col-half">
                                <label>* Contact number</label>
                                <div className="phone-wrapper">
                                    <span className="flag-icon">
                                        <i className="fa-solid fa-flag"></i> +63
                                    </span>
                                    <input type="tel" className="input-field" placeholder="" required />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn-next">Next</button>
                    </form>
                </div> 
            </div>
        </div>
    );
}

export default RegisterS1;