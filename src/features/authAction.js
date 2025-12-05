import { createAsyncThunk } from "@reduxjs/toolkit";

// Helper function for fetch requests
const fetchWithHandling = async (url, options = {}) => {
  try {
    const response = await fetch(url, { ...options, credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw data; // Will be caught in the catch block
    return data;
  } catch (error) {
    throw { message: error.message || "Something went wrong" };
  }
};

// LOGIN
export const login = createAsyncThunk(
  "Login",
  async (data, { rejectWithValue }) => {
    try {
      return await fetchWithHandling("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// REGISTER
export const RegisterUser = createAsyncThunk(
  "Register",
  async (data, { rejectWithValue }) => {
    try {
      return await fetchWithHandling("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// SEND EMAIL (FORGOT PASSWORD)
export const sendEmail = createAsyncThunk(
  "sendEmail",
  async (email, { rejectWithValue }) => {
    try {
      return await fetchWithHandling("http://localhost:3000/forgotpassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// VERIFY OTP
export const verifyOtp = createAsyncThunk(
  "verifyOtp",
  async (data, { rejectWithValue }) => {
    try {
      return await fetchWithHandling("http://localhost:3000/verifyotp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// RESET PASSWORD
export const reSetPassword = createAsyncThunk(
  "reSetPassword",
  async (data, { rejectWithValue }) => {
    try {
      return await fetchWithHandling("http://localhost:3000/resetpassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          otp: data.otp,
          password: data.password,
        }),
      });
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// LOGOUT
export const logout = createAsyncThunk(
  "logout",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchWithHandling("http://localhost:3000/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// CHECK USER AUTHENTICATION
export const checkUser = createAsyncThunk(
  "checkUser",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchWithHandling("http://localhost:3000/authMe", {
        method: "GET",
      });
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
