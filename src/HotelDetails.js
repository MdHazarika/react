import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 🔹 SAME DATA (for now)
  const hotels = [
    { id: 1, name: "Dispur", price: 2500, rating: 4.2, img: "https://upload.wikimedia.org/wikipedia/commons/2/26/Assam_Secretariat%2C_Dispur%2C_August%2C_2008.jpg", desc: "Comfortable stay in Dispur with great service." },
    { id: 2, name: "Beltola", price: 4000, rating: 4.8, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL-bIWVLTMsTk2omd89u1G-72JpiIk1SLqhw&s", desc: "Luxury rooms with premium facilities." },
    { id: 3, name: "Six Mile", price: 1800, rating: 3.9, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6e5SHjo_JS7ZSSB1YzYUADiuaq1tN-4pBkQ&s", desc: "Budget-friendly and cozy stay." },
  ];

  const hotel = hotels.find((h) => h.id === Number(id));

  if (!hotel) return <h2>Hotel not found</h2>;

  return (
    <div className="details-page">

      <img src={hotel.img} alt={hotel.name} className="details-img" />

      <div className="details-info">
        <h1>{hotel.name}</h1>
        <p>⭐ {hotel.rating}</p>
        <h2>₹{hotel.price} / night</h2>
        <p>{hotel.desc}</p>

        {/* 🔥 BOOK BUTTON */}
        <button
          className="book-btn"
          onClick={() => navigate(`/payment/${hotel.id}`)}
        >
          Book Now
        </button>
      </div>

    </div>
  );
}

export default HotelDetails;