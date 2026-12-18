
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setFlightDetails } from "../State/FlightSlice";

function FlightSearch() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [tripType, setTripType] = useState("one-way");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (source.trim().toLowerCase() === destination.trim().toLowerCase()) {
      alert("Source and destination cannot be same");
      return;
    }

    if (tripType === "round-trip" && returnDate < departureDate) {
      alert("Return date must be after departure date");
      return;
    }

    dispatch(setFlightDetails({
      tripType,
      source,
      destination,
      departureDate,
      returnDate
    }));

    navigate("/flight-booking");
  };

  return (
    <div className="container mt-5">
      <h2>Search Flights</h2>

      <form onSubmit={handleSearch}>
        <label>
          <input
            type="radio"
            value="one-way"
            checked={tripType === "one-way"}
            onChange={(e) => setTripType(e.target.value)}
          />
          One-way
        </label>

        <label className="ms-3">
          <input
            type="radio"
            value="round-trip"
            checked={tripType === "round-trip"}
            onChange={(e) => setTripType(e.target.value)}
          />
          Round-trip
        </label>

        <input
          className="form-control mt-3"
          type="text"
          placeholder="Source City"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          required
        />

        <input
          className="form-control mt-3"
          type="text"
          placeholder="Destination City"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />

        <label className="mt-3">Journey Date</label>
        <input
          className="form-control"
          type="date"
          value={departureDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDepartureDate(e.target.value)}
          required
        />

        {tripType === "round-trip" && (
          <>
            <label className="mt-3">Return Date</label>
            <input
              className="form-control"
              type="date"
              value={returnDate}
              min={departureDate}
              onChange={(e) => setReturnDate(e.target.value)}
              required
            />
          </>
        )}

        <button className="btn btn-primary mt-4" type="submit">
          Search Flights
        </button>
      </form>
    </div>
  );
}

export default FlightSearch;
