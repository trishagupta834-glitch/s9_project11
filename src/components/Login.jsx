// Registration.jsx
import React, { useState } from 'react';
import './Registration.css';

const Registration = () => {
  const [username, setUsername] = useState('');
  const [status, setStatus] = useState(false); // used only for validation feedback if needed

  const btnsubmit = (e) => {
    e.preventDefault();
    alert('Form Submitted!\nName: ' + username);
    // You can add real submission logic here later
  };

  const btnreset = () => {
    setUsername('');
    setStatus(false);
    alert('Form Reset');
  };

  const validateUsername = (value) => {
    if (value.length > 4) {
      setStatus(true);    // can be used later for Submit button if you want
    } else {
      setStatus(false);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2 className="form-title">Registration</h2>

        <form onSubmit={btnsubmit}>
          <table className="form-table">
            <tbody>
              {/* Name */}
              <tr>
                <td className="label-cell">
                  <label htmlFor="name">Name</label>
                </td>
                <td className="input-cell">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={username}
                    onChange={(e) => {
                      const v = e.target.value;
                      setUsername(v);
                      validateUsername(v);
                    }}
                  />
                </td>
              </tr>

              {/* Email id */}
              <tr>
                <td className="label-cell">
                  <label htmlFor="email">Email id</label>
                </td>
                <td className="input-cell">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email id"
                  />
                </td>
              </tr>

              {/* Password */}
              <tr>
                <td className="label-cell">
                  <label htmlFor="password">Password</label>
                </td>
                <td className="input-cell">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                  />
                </td>
              </tr>

              {/* Buttons */}
              <tr className="btn-group">
                <td colSpan="2" style={{ textAlign: 'center' }}>
                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={btnreset}
                  >
                    Reset
                  </button>
                </td>
              </tr>

              {/* Optional: show current name (for debugging / feedback) */}
              <tr>
                <td colSpan="2" style={{ textAlign: 'center' }}>
                  <div style={{ marginTop: '20px', color: '#6b4a8a', fontStyle: 'italic' }}>
                    Current name: {username || '(empty)'}
                  </div>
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