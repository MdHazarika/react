import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AllHotels.css";

function AllHotels() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const hotels = [
    { id: 1, name: "Dispur", price: 2500, rating: 4.2, img: "https://upload.wikimedia.org/wikipedia/commons/2/26/Assam_Secretariat%2C_Dispur%2C_August%2C_2008.jpg" },
    { id: 2, name: "Beltola", price: 4000, rating: 4.8, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL-bIWVLTMsTk2omd89u1G-72JpiIk1SLqhw&s" },
    { id: 3, name: "Six Mile", price: 1800, rating: 3.9, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6e5SHjo_JS7ZSSB1YzYUADiuaq1tN-4pBkQ&s" },
    { id: 4, name: "Khanapara", price: 3200, rating: 4.5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyj4z7t_ofwfyJEzDYJ-Qhu7eTrfTFUfRvnw&s" },
    { id: 5, name: "Ganeshguri", price: 5500, rating: 4.9, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQefjtE73wzGpAK9mDCPn9nlp2xpLgR6T12qQ&s" },
  ];

  const filteredHotels = hotels
    .filter((hotel) =>
      hotel.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (filter === "low") return a.price - b.price;
      if (filter === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="all-hotels">
      <h1>All Hotels</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search hotels..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="">Sort by Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      <div className="hotel-grid">
        {filteredHotels.map((hotel) => (
          <div
            className="hotel-card"
            key={hotel.id}
            onClick={() => navigate(`/hotel/${hotel.id}`)}
          >
            {/* ✅ IMAGE ADDED */}
            <img src={hotel.img} alt={hotel.name} />

            <div className="hotel-info">
              <h3>{hotel.name}</h3>
              <p>₹{hotel.price}/night</p>
              <span>⭐ {hotel.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllHotels;