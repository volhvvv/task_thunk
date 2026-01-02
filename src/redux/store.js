import { configureStore } from "@reduxjs/toolkit";
import users from "./users";
import posts from "./posts";
import auth from "./auth";
import profile from "./profile";

export const store = configureStore({
  reducer: {
    users,
    posts,
    auth,
    profile,
  },
});
