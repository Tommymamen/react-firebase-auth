import React,{useState} from 'react'
import {auth} from '../../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth';


const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const SignIn = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        console.log('User signed in:', user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error('Error signing in:', errorCode, errorMessage);
      });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    SignIn();
  }

  return (
    <div className='signin-container'>
      <form onSubmit={handleSubmit}>
        <h1>Log In to your account</h1>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}></input>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}></input>
        <button type="submit">Log in</button>
      </form>
    </div>
  )
};

export default SignIn
