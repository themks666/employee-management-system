import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	user: null,
	token: null,
	isAuthenticated: false,
};

const userSlice = createSlice({
	name: "user-data",
	initialState,
	reducers: {
		loginUser: (state, action) => {
			state.user = action.payload.user;
			state.token = action.payload.token;
			state.isAuthenticated = true
			console.log("this is login data",state.user);
			
		},
		logOutUser: (state) => {
			state.user = null;
			state.token = null
			state.isAuthenticated = false
		},
    test:()=>{
      console.log("this is working");
      
    }
	},
});

export const { loginUser, logOutUser, test} = userSlice.actions
export default userSlice.reducer