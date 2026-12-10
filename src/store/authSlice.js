import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { register, login, getMe, clearToken, getToken, setToken } from '../api/client.js';

// --- thunks: async actions that call the API client ---

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ character_name, email, password }, { rejectWithValue }) => {
    try {
      const data = await register(character_name, email, password);
      // Persist the token immediately — the user is logged in on register.
      setToken(data.token);
      return data.user;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ character_name, password }, { rejectWithValue }) => {
    try {
      const data = await login(character_name, password);
      setToken(data.token);
      return data.user;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchMe = createAsyncThunk(
  'auth/fetchMe',
  async (_, { rejectWithValue }) => {
    try {
      const { user } = await getMe();
      return user;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// --- the slice ---

const initialState = {
  user: null,
  status: 'idle',          // idle | loading | succeeded | failed
  error: null,
  // Deriving "am I logged in" from a stored token at boot:
  isAuthenticated: Boolean(getToken()),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      clearToken();
      state.user = null;
      state.isAuthenticated = false;
      state.status = 'idle';
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // register
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // login
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // fetchMe
      .addCase(fetchMe.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(fetchMe.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
        // Token existed but was rejected — client.js already cleared it;
        // sync Redux with that reality.
        state.isAuthenticated = false;
        state.user = null;
      });
  },
});

export const { logout, clearError } = authSlice.actions;

export default authSlice.reducer;