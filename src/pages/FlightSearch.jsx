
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
  const [searched, setSearched] = useState(false);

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

    setSearched(true);
  };

  return (
    <div className="container mt-5">
      <h2>Search Flights</h2>

      <form onSubmit={handleSearch}>
        <label>
          <input
            type="radio"
            checked={tripType === "one-way"}
            onChange={() => {
              setTripType("one-way");
              setReturnDate("");
            }}
          />
          One-way
        </label>

        <label className="ms-3">
          <input
            type="radio"
            checked={tripType === "round-trip"}
            onChange={() => setTripType("round-trip")}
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
          min={new Date().toISOString().split("T")[0]}
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
          required
        />

        {tripType === "round-trip" && (
          <>
            <label className="mt-3">Return Date</label>
            <input
              className="form-control"
              type="date"
              min={departureDate}
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              required
            />
          </>
        )}

        <button className="btn btn-primary mt-4" type="submit">
          Search Flights
        </button>
      </form>

      {searched && (
        <div className="mt-4">
          <h3>Available Flights</h3>

          <p>Phoenix Airlines</p>
          <p>{source} → {destination}</p>
          <p>Departure: {departureDate}</p>

          <button
            className="book-flight btn btn-success"
            onClick={() => navigate("/flight-booking")}
          >
            Book Flight
          </button>
        </div>
      )}
    </div>
  );
}

export default FlightSearch;
