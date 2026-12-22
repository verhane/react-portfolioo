// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth ,db } from "@/firebaseConfig";

// SIGN UP: create the account, save the name in Auth and Firestore
export const signUp = createAsyncThunk(
  "auth/signUp",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(cred.user, { displayName: name });
      await setDoc(doc(db, "users", cred.user.uid), {
        name,
        email,
        createdAt: serverTimestamp(),
      });

      return { uid: cred.user.uid, name, email }; // plain object only
    } catch (err) {
      return rejectWithValue(err.code); // e.g. "auth/email-already-in-use"
    }
  }
);

// SIGN IN: log in, then read the name from Firestore
export const signIn = createAsyncThunk(
  "auth/signIn",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);

      const snap = await getDoc(doc(db, "users", cred.user.uid));
      const name = snap.exists() ? snap.data().name : cred.user.displayName;

      return { uid: cred.user.uid, name, email: cred.user.email };
    } catch (err) {
      return rejectWithValue(err.code); // e.g. "auth/invalid-credential"
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  await signOut(auth);
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,        // { uid, name, email } or null
    status: "idle",    // idle | loading | succeeded | failed
    error: null,
    authReady: false,  // true once Firebase told us if someone is logged in
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.authReady = true;
    },
    clearUser: (state) => {
      state.user = null;
      state.authReady = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // sign up
      .addCase(signUp.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(signUp.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? action.error.message;
      })
      // sign in
      .addCase(signIn.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? action.error.message;
      })
      // logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.status = "idle";
      });
  },
});

export const { setUser, clearUser } = authSlice.actions;
export const authReducer =    authSlice.reducer;

// selectors
export const selectUser = (state) => state.auth.user;
export const selectUserName = (state) => state.auth.user?.name;