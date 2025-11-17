import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Updated imports
import { AuthProvider } from "./AuthContext";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="text-center p-4 bg-blue-50 min-h-screen">
          <h1 className="text-3xl font-bold mb-6 text-blue-700">React Firebase Auth Example</h1>
          <Routes> {/* Updated to Routes */}
            <Route path="/register" element={<Register />} /> {/* Changed component to element */}
            <Route path="/" element={<Login />} /> {/* Changed component to element */}
            <Route path="/login" element={<Login />} /> {/* Changed component to element */}
            <Route path="/dashboard" element={<Dashboard />} /> {/* Changed component to element */}
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
