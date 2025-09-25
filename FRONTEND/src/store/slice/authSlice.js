import { createSlice } from '@reduxjs/toolkit';  //Here we import the createSlice function from reduxjs toolkit.

const initialState = {  //Here we create an initialState object.
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',  //Here we create a name for the slice.
  initialState,
  reducers: {    // only from here we can access the initialState object property.
    login: (state, action) => {  //Here we create a reducer that defines how the state changes when action happens.
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {       //Here we create a logout reducer that defines how the state changes when action happens.
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { login,logout } = authSlice.actions;
export default authSlice.reducer;