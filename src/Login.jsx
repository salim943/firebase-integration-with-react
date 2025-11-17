import React, { useState } from "react";
import { auth } from "./firebase"; // Ensure `auth` is imported correctly
import { signInWithEmailAndPassword } from 'firebase/auth'; // Import signInWithEmailAndPassword function
import { useNavigate } from "react-router-dom"; // Using useNavigate for navigation
import { Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Using useNavigate for routing

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Use the signInWithEmailAndPassword function from Firebase v9+
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // Redirect to the dashboard on successful login
      navigate("/dashboard");
    } catch (error) {
      // Handle errors (e.g., invalid credentials)
      setError(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-80">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />
        <button type="submit" className="bg-green-500 text-white p-2 rounded w-full">
          Login
        </button>
      </form>
      <br/>
<p>New User? <span><Link to="/register"><u>Register</u></Link></span></p>

    </div>
  );
};

export default Login;
