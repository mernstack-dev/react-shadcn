import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("auth_user");
const savedToken = localStorage.getItem("auth_token");

const fakeAuthApi = ({ name, email, password }) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!email.includes("@")) {
        reject(new Error("Please enter a valid email address"));
        return;
      }
      if (password.length < 6) {
        reject(new Error("Password must be at least 6 characters"));
        return;
      }
      resolve({
        user: {
          id: crypto.randomUUID(),
          name: name || email.split("@")[0],
          email,
        },
        token: `fake-jwt-${Date.now()}`,
      });
    }, 800);
  });

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      return await fakeAuthApi(credentials);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      return await fakeAuthApi(payload);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken || null,
  status: "idle",
  error: null,
};

const persist = (state) => {
  if (state.user && state.token) {
    localStorage.setItem("auth_user", JSON.stringify(state.user));
    localStorage.setItem("auth_token", state.token);
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
      localStorage.removeItem("auth_user");
      localStorage.removeItem("auth_token");
    },
    updateProfile(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem("auth_user", JSON.stringify(state.user));
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        persist(state);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        persist(state);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { logout, updateProfile } = authSlice.actions;
export default authSlice.reducer;
