import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Component Imports
import Login from './components/Login';
import RegisterS1 from './components/RegisterS1';
import RegisterS2 from './components/RegisterS2';
import RegisterS3 from './components/RegisterS3';
import ForgotPassword from './components/ForgotPassword';
import EmailConfirmation from './components/EmailConfirmation';
import NewPassword from './components/NewPassword';
import NewPasswordConfirmation from './components/NewPasswordConfirmation';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* --- REDIRECTS (Fixes the blank screen) --- */}
          {/* If user goes to "/", send them to Login */}
          <Route path="/" element={<Navigate to="/login" />} />
          {/* If user goes to "/register", send them to Step 1 */}
          <Route path="/register" element={<Navigate to="/register_s1" />} />

          {/* --- AUTHENTICATION FLOW --- */}
          <Route path="/login" element={<Login />} />
          <Route path="/register_s1" element={<RegisterS1 />} />
          <Route path="/register_s2" element={<RegisterS2 />} />
          <Route path="/register_s3" element={<RegisterS3 />} />

          {/* --- PASSWORD RECOVERY FLOW --- */}
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/email-confirmation" element={<EmailConfirmation />} />
          <Route path="/new-password" element={<NewPassword />} />
          <Route path="/new-password-confirmation" element={<NewPasswordConfirmation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;