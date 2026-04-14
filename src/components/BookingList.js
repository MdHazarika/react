import React from "react";

function BookingList({ bookings }) {
  return (
    <div>
      <h3>Bookings</h3>
      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <p><strong>Name:</strong> {b.name}</p>
            <p><strong>Date:</strong> {b.date}</p>
            <p><strong>Service:</strong> {b.service}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default BookingList;