import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1>PHOENIX AIRLINES</h1>

      <h2>Welcome to Phoenix Airlines</h2>

      <p>Book your flight and enjoy your journey.</p>

      <button onClick={() => navigate("/flight-search")}>
        Book Flight
      </button>
    </div>
  );
}

export default Home;
