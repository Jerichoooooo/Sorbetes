import React, { useState } from 'react';
import './Login.css'; 

// Import the image from the src folder (one level up from components)
import loginImg from '../login.png'; 

function Login() {
    // State to handle password visibility toggle
    const [passwordVisible, setPasswordVisible] = useState(false);

    // Function to toggle the state boolean
    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };

    return (
        <div className="login-container">
            {/* Left Pane: Image Section */}
            <div className="left-pane">
                <img src={loginImg} alt="Sorbetes Branding" />
            </div>

            {/* Right Pane: Form Section */}
            <div className="right-pane">
                
                <div className="top-nav">
                    Don't have an account? <a href="/register">Sign up</a>
                </div>

                <div className="form-wrapper">
                    <h1>Sign in</h1>
                    <p className="subtitle">Let’s keep your shelves fresh.</p>

                    <button className="social-btn">
                        <i className="fab fa-google"></i> Continue with Google
                    </button>
                    <button className="social-btn">
                        <i className="fab fa-facebook-f"></i> Continue with Facebook
                    </button>

                    <div className="divider">or</div>

                    <form action="#">
                        <div className="input-group">
                            <label htmlFor="email">E-mail or username</label>
                            <input type="text" id="email" placeholder="Enter your e-mail or username" />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <div className="password-wrapper">
                                <input 
                                    // Dynamically switch type based on state
                                    type={passwordVisible ? "text" : "password"} 
                                    id="password" 
                                    placeholder="Enter your password" 
                                />
                                <i 
                                    // Dynamically switch icon class based on state
                                    className={`fa-regular ${passwordVisible ? "fa-eye-slash" : "fa-eye"} toggle-password`}
                                    onClick={togglePasswordVisibility}
                                ></i>
                            </div>
                        </div>

                        <div className="utility-links">
                            <label className="remember-me">
                                <input type="checkbox" /> Remember me
                            </label>
                            <a href="/forgot-password">Forgot password?</a>
                        </div>

                        <button type="submit" className="btn-login">Log in</button>

                        <div className="form-footer">
                            By continuing, you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
                            <span className="mobile-signup">Don’t have an account? <a href="/register">Signup</a></span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
