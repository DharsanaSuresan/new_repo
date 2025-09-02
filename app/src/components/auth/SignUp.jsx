
import React, { useState } from 'react';
import { auth } from '../../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import './Auth.css';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // User signed up successfully!
    } catch (error) { 
      setError(error.message);
    }
  };

  return (
    <div className='auth-container'>
      {/* <h2>Sign Up</h2> */}
      <form onSubmit={handleSignUp}>
        <div className="vertical">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Sign Up</button>
          {error && <p>{error}</p>}
        </div>
      </form>
    </div>
  );
};

export default SignUp;
