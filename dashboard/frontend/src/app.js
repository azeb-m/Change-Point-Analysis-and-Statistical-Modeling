import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Prices from "./components/Prices";
import Events from "./components/Events";
import ChangePoints from "./components/ChangePoints";
import Analysis from "./components/Analysis";
import Correlation from "./components/Correlation";

import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />

      <div className="main-container">
        <Routes>
          <Route path="/prices" element={<Prices />} />
          <Route path="/events" element={<Events />} />
          <Route path="/change_points" element={<ChangePoints />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/correlation" element={<Correlation />} />
          <Route path="*" element={<Prices />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
