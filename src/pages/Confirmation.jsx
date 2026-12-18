
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Confirmation() {
  const navigate = useNavigate();

  const flight = useSelector((state) => state.flight);

  return (
    <div className="container mt-5">
      <h1>Booking Confirmed!</h1>

      <h3>Passenger Details</h3>
      <p>Name: {flight.passenger.name}</p>
      <p>Email: {flight.passenger.email}</p>
      <p>Phone: {flight.passenger.phone}</p>

      <h3>Flight Details</h3>
      <p>Trip Type: {flight.tripType}</p>
      <p>Source: {flight.source}</p>
      <p>Destination: {flight.destination}</p>
      <p>Departure Date: {flight.departureDate}</p>

      {flight.tripType === "round-trip" && (
        <p>Return Date: {flight.returnDate}</p>
      )}

      <button
        onClick={() => navigate("/")}
        className="btn btn-primary mt-3"
      >
        Go to Home
      </button>
    </div>
  );
}

export default Confirmation;
