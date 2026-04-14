import React from "react";
import { useParams } from "react-router-dom";

function Payment() {
  const { id } = useParams();

  const handlePayment = () => {
    alert("Payment Successful (Demo)");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Payment Page</h1>
      <p>Booking Hotel ID: {id}</p>

      <button onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default Payment;