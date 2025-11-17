import React, { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { useNavigate } from "react-router-dom"; // Changed to useNavigate

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate(); // Using useNavigate for navigation

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/login"); // Changed to use navigate
    } else {
      const fetchUserData = async () => {
        const userDoc = await db.collection("users").doc(auth.currentUser.uid).get();
        if (userDoc.exists) {
          setUserData(userDoc.data());
        }
      };
      fetchUserData();
    }
  }, [navigate]); // Changed history to navigate in dependency array

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login"); // Changed to use navigate
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Welcome, {userData ? userData.name : "User"}</h2>
      <button onClick={handleLogout} className="bg-red-500 text-white p-2 rounded w-40">
        Logout
      </button>
      {userData && <p className="mt-4 text-gray-700">Your email: {userData.email}</p>}
    </div>
  );
};

export default Dashboard;
