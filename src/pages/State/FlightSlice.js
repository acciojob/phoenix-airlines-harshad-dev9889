import { createSlice } from "@reduxjs/toolkit";

const flightSlice = createSlice({
  name: "flight",
  initialState: {
    tripType: "one-way",
    source: "",
    destination: "",
    departureDate: "",
    returnDate: "",
    passenger: {}
  },
  reducers: {
    setFlightDetails: (state, action) => {
      state.source = action.payload.source;
      state.destination = action.payload.destination;
      state.tripType = action.payload.tripType;
      state.departureDate = action.payload.departureDate;
      state.returnDate = action.payload.returnDate;
    },
    setPassengerDetails: (state, action) => {
      state.passenger = action.payload;
    }
  }
});

export const { setFlightDetails, setPassengerDetails } = flightSlice.actions;

export default flightSlice.reducer;
