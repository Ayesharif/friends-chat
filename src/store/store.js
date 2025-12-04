import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/authSlice.js'
import userReducer from '../features/userSlice.js'
// import productReducer from '../features/slices/productSlice'
// import adminReducer from '../features/slices/adminSlice.js'
// import userReducer from '../features/slices/userSlice.js'
import chatReducer from '../features/chatSlice.js'
export const store = configureStore({
  reducer: {

    auth: authReducer,
    user: userReducer,
    // admin: adminReducer,
    chat: chatReducer
  },
});