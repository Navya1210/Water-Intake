import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Goal from "./pages/Goal";
import Dashboard from "./pages/Dashboard";
import Reminder from "./pages/Reminder";
import Tips from "./pages/Tips";
import Profile from "./pages/Profile";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/goal">Goal</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/reminder">Reminder</Link>
        <Link to="/tips">Tips</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/goal" element={<Goal />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reminder" element={<Reminder />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
