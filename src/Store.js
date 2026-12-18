import { configureStore } from "@reduxjs/toolkit";
import flightReducer from "./State/FlightSlice";

const Store = configureStore({
  reducer: {
    flight: flightReducer
  }
});

export default Store;
