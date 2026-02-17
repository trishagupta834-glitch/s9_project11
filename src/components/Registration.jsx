import React, { useState } from 'react';
import './Registration.css';

const Registration = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showUsernameMessage, setShowUsernameMessage] = useState(false);
  const [showPasswordMatchMessage, setShowPasswordMatchMessage] = useState(false);

  // Validation logic using if-else
  let usernameIsValid = false;
  if (username.trim().length > 4) {
    usernameIsValid = true;
  }

  let passwordsAreEqual = false;
  if (
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword
  ) {
    passwordsAreEqual = true;
  }

  let formIsValid = false;
  if (usernameIsValid && passwordsAreEqual) {
    formIsValid = true;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Registration successful!');
  };

  const handleReset = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setShowUsernameMessage(false);
    setShowPasswordMatchMessage(false);
    alert('Form reset');
  };

  let usernameFeedback = null;
  if (showUsernameMessage) {
    if (usernameIsValid) {
      usernameFeedback = (
        <div style={{ fontWeight: '500', color: '#16a34a' }}>
          ✓ Username is valid
        </div>
      );
    } else {
      usernameFeedback = (
        <div style={{ fontWeight: '500', color: '#dc2626' }}>
          ✗ Username too short (minimum 5 characters)
        </div>
      );
    }
  }

  let passwordMatchFeedback = null;
  if (showPasswordMatchMessage) {
    if (passwordsAreEqual) {
      passwordMatchFeedback = (
        <div style={{ fontWeight: '500', color: '#16a34a' }}>
          ✓ Passwords match
        </div>
      );
    } else {
      passwordMatchFeedback = (
        <div style={{ fontWeight: '500', color: '#dc2626' }}>
          ✗ Passwords do not match
        </div>
      );
    }
  }

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2 className="form-title">Registration</h2>

        <form onSubmit={handleSubmit}>
          <table className="form-table">
            <tbody>
              <tr>
                <td className="label-cell">
                  <label htmlFor="name">Name</label>
                </td>
                <td className="input-cell">
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setShowUsernameMessage(true);
                    }}
                    onBlur={() => setShowUsernameMessage(true)}
                  />
                </td>
              </tr>

              <tr>
                <td className="label-cell">
                  <label htmlFor="email">Email id</label>
                </td>
                <td className="input-cell">
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </td>
              </tr>

              <tr>
                <td className="label-cell">
                  <label htmlFor="password">Password</label>
                </td>
                <td className="input-cell">
                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </td>
              </tr>

              <tr>
                <td className="label-cell">
                  <label htmlFor="confirm-password">Confirm Password</label>
                </td>
                <td className="input-cell">
                  <input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setShowPasswordMatchMessage(true);
                    }}
                    onBlur={() => setShowPasswordMatchMessage(true)}
                  />
                </td>
              </tr>

              <tr className="btn-group">
                <td colSpan="2" style={{ textAlign: 'center' }}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!formIsValid}
                  >
                    Submit
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleReset}
                  >
                    Reset
                  </button>
                </td>
              </tr>

              <tr>
                <td colSpan="2" style={{ textAlign: 'center' }}>
                  <div style={{ marginTop: '16px' }}>{usernameFeedback}</div>
                  <div style={{ marginTop: '8px' }}>{passwordMatchFeedback}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </div>
    </div>
  );
};

export default Registration;