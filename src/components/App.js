import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './../styles/App.css';

import Home from "../pages/Home";
import FlightSearch from "../pages/FlightSearch";
import FlightBooking from "../pages/FlightBooking";
import Confirmation from "../pages/Confirmation";

const App = () => {
  return (
    <div>
      {/* Do not remove the main div */}

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/flight-search" element={<FlightSearch />} />
          <Route path="/flight-booking" element={<FlightBooking />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </BrowserRouter>

    </div>
  );
};

export default App;
