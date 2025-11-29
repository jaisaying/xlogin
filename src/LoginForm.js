import React, { useState } from 'react';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    
    console.log('Submitted:', { username, password });
    
    // Reset message
    setMessage('');

    // Check if fields are empty
    if (!username || !password) {
      setMessage('Please fill both fields');
      return;
    }

    // Check for MULTIPLE valid credentials
    if (
      (username === 'user' && password === 'password') ||
      (username === 'Deepika yadav' && password === '12345678') ||
      (username === 'deepika' && password === '12345')
    ) {
      setMessage(`Welcome, ${username}!`);
    } else {
      setMessage('Invalid username or password');
    }
  };

  return (
    <div className="login-container">
      <h2>XLogin</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
          />
        </div>
        
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>
        
        <button type="submit">Submit</button>
      </form>

      {message && (
        <div className={message.includes('Welcome') ? 'success' : 'error'}>
          <strong>{message}</strong>
        </div>
      )}

      <div style={{ marginTop: '20px', background: '#f0f0f0', padding: '10px', borderRadius: '5px' }}>
        <h4>Valid Credentials:</h4>
        <p>👉 <strong>user</strong> / <strong>password</strong></p>
        <p>👉 <strong>Deepika yadav</strong> / <strong>12345678</strong></p>
        <p>👉 <strong>deepika</strong> / <strong>12345</strong></p>
      </div>
    </div>
  );
};

export default LoginForm;