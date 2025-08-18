import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/Auth';

const LoginPage = () => {
  const [currentState, setCurrentState] = useState("Sign Up");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);

  const { login } = useContext(AuthContext);

  const onSubmitHandler = (event) => {
    event.preventDefault();
    
    if (currentState === "Sign Up" && !isDataSubmitted) {
      setIsDataSubmitted(true);
      return;
    }

    const credentials = currentState === "Sign Up" 
      ? { fullName, email, password, bio }
      : { email, password };

    login(currentState === "Sign Up" ? 'signup' : 'login', credentials);
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setFullName("");
    setBio("");
    setIsDataSubmitted(false);
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
      
      {/* Logo Section */}
      <div className="text-center">
        <div className="bg-purple-600 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center">
            <div className="text-purple-600 text-2xl font-bold">💬</div>
          </div>
        </div>
        <h1 className="text-white text-4xl font-bold">QuickChat</h1>
        <p className="text-white/80 mt-2">Connect instantly with friends</p>
      </div>

      {/* Form Section */}
      <form 
        onSubmit={onSubmitHandler} 
        className='border-2 bg-white/10 backdrop-blur-md text-white border-white/20 p-8 flex flex-col gap-6 rounded-xl shadow-2xl w-full max-w-md'
      >
        <h2 className='font-medium text-2xl flex justify-between items-center'>
          {currentState}
          {isDataSubmitted && (
            <button 
              type="button"
              onClick={() => setIsDataSubmitted(false)} 
              className='w-6 h-6 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors'
            >
              ←
            </button>
          )}
        </h2>

        {/* Full Name Input - Only for Sign Up, first step */}
        {currentState === "Sign Up" && !isDataSubmitted && (
          <input 
            onChange={(e) => setFullName(e.target.value)} 
            value={fullName} 
            type="text" 
            className='p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-white placeholder-white/70' 
            placeholder='Enter Full Name...' 
            required 
          />
        )}

        {/* Email and Password - Show for Login or Sign Up first step */}
        {!isDataSubmitted && (
          <>
            <input 
              onChange={(e) => setEmail(e.target.value)} 
              value={email} 
              type="email" 
              placeholder='Enter Email...' 
              required 
              className='p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-white placeholder-white/70'
            />

            <input 
              onChange={(e) => setPassword(e.target.value)} 
              value={password} 
              type="password" 
              placeholder='Enter Password...' 
              required 
              className='p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-white placeholder-white/70'
            />
          </>
        )}

        {/* Bio Input - Only for Sign Up, second step */}
        {currentState === "Sign Up" && isDataSubmitted && (
          <textarea 
            onChange={(e) => setBio(e.target.value)} 
            value={bio}
            rows={4} 
            className='p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-white placeholder-white/70 resize-none' 
            placeholder='Tell us a bit about yourself...'
            required
          />
        )}

        <button 
          type="submit" 
          className='py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105'
        >
          {currentState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        <div className='flex items-center gap-2 text-sm text-white/70'>
          <input type="checkbox" required className='accent-purple-500' />
          <p>Agree to the terms of use & privacy policy</p>
        </div>

        <div className='flex flex-col gap-2'>
          {currentState === "Sign Up" ? (
            <p className='text-sm text-white/70 text-center'>
              Already have an account?{' '}
              <span
                onClick={() => {
                  setCurrentState("Login");
                  resetForm();
                }}
                className='font-medium text-white cursor-pointer hover:underline'
              >
                Login Here
              </span>
            </p>
          ) : (
            <p className='text-sm text-white/70 text-center'>
              Create an Account{' '}
              <span
                onClick={() => {
                  setCurrentState("Sign Up");
                  resetForm();
                }}
                className='font-medium text-white cursor-pointer hover:underline'
              >
                Register here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default LoginPage;