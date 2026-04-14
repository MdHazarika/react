import React, { useState } from "react";
import "./Home.css";

function Home() {
  const [tripType, setTripType] = useState("flight");

  return (
    <div className="home">
      <div className="search-box">

        {/* Tabs */}
        <div className="tabs">
          <button onClick={() => setTripType("flight")}>Flights</button>
          <button onClick={() => setTripType("train")}>Trains</button>
          <button onClick={() => setTripType("hotel")}>Hotels</button>
        </div>

        {/* Form */}
        <div className="form">
          <input type="text" placeholder="From" />
          <input type="text" placeholder="To" />
          <input type="date" />
          <button className="search-btn">Search</button>
        </div>

      </div>
    </div>
  );
}

export default Home;