import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./userSlice.jsx";

const store = configureStore({
  reducer: { auth: authReducer }
})
export default store