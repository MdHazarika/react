import React, { useState } from "react";
import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import HotelPage from "./AllHotels1";
import HotelDetails from "./HotelDetails";
import Payment from "./Payment";


/* ================= HOME PAGE ================= */
function Home() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults");

  const navigate = useNavigate();

  const handleSearch = () => {
    if (!destination || !checkIn || !checkOut) {
      alert("Please fill all fields");
      return;
    }
    navigate(`/hotels?city=${destination}`);
  };

  return (
    <div className="container">

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">TravelStay</div>
        <div className="nav-links">
          <span>Home</span>
          <span>Destinations</span>
          <span>Offers</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <div className="nav-buttons">
          <button className="btn-outline">Sign In</button>
          <button className="btn-outline">Sign Up</button>
        </div>
      </div>

      {/* HERO */}
      <div className="hero">
        <div className="overlay">
          <h1>Find Your Perfect Stay In Assam</h1>
          <p>Discover the best hotels and resorts around You</p>

          <div className="search-box">

            <div className="field">
              <label>Where are you going?</label>
              <input
                type="text"
                placeholder="Enter destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Check In</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Check Out</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Guests</label>
              <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                <option>2 Adults</option>
                <option>1 Adult</option>
                <option>2 Adults, 1 Child</option>
                <option>Family</option>
              </select>
            </div>

            <button className="search-btn" onClick={handleSearch}>
              Search
            </button>

          </div>
        </div>
      </div>

      {/* DESTINATIONS */}
      <div className="section">
        <h2>Popular Destinations</h2>
        <div className="cards">

          <div 
            className="card" 
            onClick={() => navigate("/hotels?city=Paris")}
          >
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGY069NI1lDlLBHmzwAMY6057Xuh9TyosCgg&s" alt="Paris" />
            <div className="card-title">Kaziranga</div>
          </div>

          <div 
            className="card" 
            onClick={() => navigate("/hotels?city=Maldives")}
          >
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCIPDy6VNB53ADXHLZoizWRLXX9nyXuFI4Gg&s" alt="Maldives" />
            <div className="card-title">Guwahati</div>
          </div>


        <div 
            className="card" 
            onClick={() => navigate("/hotels?city=Maldives")}
          >
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNnAgJgRBJHzDKBBKDS0ZhtqFrm9UA7yzDpw&s" alt="Maldives" />
            <div className="card-title">Diphu</div>
          </div>
          
          <div 
            className="card" 
            onClick={() => navigate("/hotels?city=Maldives")}
          >
            <img src="https://s7ap1.scene7.com/is/image/incredibleindia/lachit-borphukan-maidam-jorhat-assam-1-attr-hero?qlt=82&ts=1742174331361" alt="Maldives" />
            <div className="card-title">Jorhat</div>
          </div>

          




        </div>
      </div>

      {/* OFFERS + REVIEWS */}
      <div className="section row">
        <div className="offers">
          <h2>Special Offers</h2>
          <div className="cards">
            <div className="offer">
              <h3>Summer Sale</h3>
              <p>Up to 30% Off</p>
              <button>View Offers</button>
            </div>

            <div className="offer">
              <h3>Last Minute Deals</h3>
              <p>Save 25% Today</p>
              <button>View Offers</button>
            </div>
          </div>
        </div>

        <div className="review-box">
          <h2>Customer Reviews</h2>
          <div className="review">
            <p>★★★★★</p>
            <p>"Amazing experience! The hotel was fantastic and service was top-notch."</p>
            <h4>- Emily R.</h4>
            <button>Read More</button>
          </div>
        </div>
      </div>

      {/* WHY SECTION */}
      <div className="section why">
        <h2>Why Book with Us?</h2>
        <div className="why-cards">
          <div>🏨<p>Best Price Guarantee</p></div>
          <div>🎧<p>24/7 Support</p></div>
          <div>🌍<p>Top Destinations</p></div>
        </div>
      </div>

      <div>
      <h2>Luxury Rooms & Suites</h2>

      {/* your cards here */}

      <button onClick={() => navigate("/hotels")}>
        View All →
      </button>
    </div>

      <div className="footer">© 2026 TravelStay</div>
    </div>
  );
}

/* ================= ROUTING ================= */
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/hotels" element={<HotelPage />} />
      <Route path="/hotel/:id" element={<HotelDetails />} />
      <Route path="/payment/:id" element={<Payment />} />
    </Routes>
  );
}



export default App;