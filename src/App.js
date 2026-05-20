import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// Public Pages
import Home from "./Home/home";
import SignIn from "./auth/sign-in";
import SignUp from "./auth/sign-up";
import ForgetPassword from "./auth/forget-password";

// Route Protection
import ProtectedRoute from "./auth/protected-route";
import AuthRoute from "./auth/auth-route";

// User Pages
import UserHome from "./user/home";
import Profile from "./user/profile";
import Backup from "./user/back-up";
import LearnDDS from "./user/learn-dds";
import Notes from "./user/notes";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Auth Restricted Routes */}
        <Route path="/" element={<AuthRoute><Home /></AuthRoute>} />
        <Route path="/sign-in" element={<AuthRoute><SignIn /></AuthRoute>} />
        <Route path="/sign-up" element={<AuthRoute><SignUp /></AuthRoute>} />
        <Route path="/forget-password" element={<AuthRoute><ForgetPassword /></AuthRoute>} />

        {/* Protected Routes */}
        <Route path="/user-home" element={<ProtectedRoute><UserHome /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/back-up" element={<ProtectedRoute><Backup /></ProtectedRoute>} />
        <Route path="/learn-dds" element={<ProtectedRoute><LearnDDS /></ProtectedRoute>} />
        <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;