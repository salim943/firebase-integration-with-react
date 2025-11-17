import React, { useState } from "react";
import { auth, db } from "./firebase"; // Using Firebase 9+ imports
import { useNavigate } from "react-router-dom"; // Using useNavigate for navigation
import { Link } from 'react-router-dom';

// Importing required Firebase functions for creating a user and writing to Firestore
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Using useNavigate for routing

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // Create a user using Firebase v9+ syntax
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Save user data to Firestore
      await setDoc(doc(db, "users", user.uid), {
        name: "John Doe",
        email: user.email,
      });

      // Navigate to dashboard
      navigate("/dashboard");
    } catch (error) {
      setError(error.message); // Handle registration errors
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleRegister} className="bg-white p-6 rounded shadow-md w-80">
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
        <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full">
          Register
        </button>
      </form>
      <p>Already a User? <span><Link to="/"><u>Login</u></Link></span></p>
    </div>
  );
};

export default Register;
