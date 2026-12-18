
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setPassengerDetails } from "../State/FlightSlice";

function FlightBooking() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const flight = useSelector((state) => state.flight);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    if (!/^[A-Za-z ]+$/.test(name.trim())) {
      alert("Please enter a valid name");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Please enter a valid 10 digit phone number");
      return;
    }

    dispatch(setPassengerDetails({ name, email, phone }));

    navigate("/confirmation");
  };

  return (
    <div className="container mt-5">
      <h2>Passenger Details</h2>

      <form onSubmit={handleBooking}>
        <input
          type="text"
          className="form-control mt-3"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          className="form-control mt-3"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          className="form-control mt-3"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          maxLength="10"
          required
        />

        <button type="submit" className="btn btn-primary mt-4">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default FlightBooking;
