import { useEffect } from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  useAppDispatch,
  useAppSelector,
} from "./app/hooks";

import { useGetMeQuery } from "./features/auth/authApi";

import {
  setCredentials,
  clearCredentials,
} from "./features/auth/authSlice";

import Loader from "./components/common/Loader";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import ComingSoon from "./pages/ComingSoon";
import Onboarding from "./pages/Onboarding";
import Profile from "./pages/Profile";
import OnboardingGuard from "./routes/OnboardingGuard";
import Wardrobe from "./pages/wardrobe/Wardrobe";
import AddClothing from "./pages/wardrobe/AddClothing";
import ClothingDetails from "./pages/wardrobe/ClothingDetails";
import EditClothing from "./pages/wardrobe/EditClothing";

const App = () => {
  const dispatch = useAppDispatch();

  const initialized = useAppSelector(
    (state) => state.auth.initialized
  );

  const {
    data,
    error,
    isSuccess,
    isError,
    refetch,
  } = useGetMeQuery();

  const unauthorized =
    error &&
    "status" in error &&
    error.status === 401;

  useEffect(() => {
    if (isSuccess && data?.user) {
      dispatch(setCredentials(data.user));
    } else if (isError && unauthorized) {
      dispatch(clearCredentials());
    }
  }, [
    data,
    isSuccess,
    isError,
    unauthorized,
    dispatch,
  ]);

  if (isError && !unauthorized && !initialized) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-ivory gap-4 p-6">
        <h1 className="font-display text-2xl">
          Unable to connect
        </h1>

        <p className="text-stone-500 text-center">
          Please check your connection and try again.
        </p>

        <button
          onClick={() => refetch()}
          className="bg-charcoal text-white rounded-xl px-6 py-3"
        >
          Try again
        </button>
      </main>
    );
  }

  if (!initialized) {
    return <Loader />;
  }

  return (
  <Routes>
    <Route path="/" element={<Landing />} />

    {/* Public routes */}
    <Route element={<PublicRoute />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>

    {/* Protected routes */}
    <Route element={<ProtectedRoute />}>

  <Route
    path="/onboarding"
    element={<Onboarding />}
  />

  <Route element={<OnboardingGuard />}>

    <Route element={<DashboardLayout />}>

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/wardrobe"
          element={<Wardrobe />}
        />

        <Route
          path="/wardrobe/add"
          element={<AddClothing />}
        />
            <Route
              path="/wardrobe/:id"
              element={<ClothingDetails />}
            />

            <Route
              path="/wardrobe/:id/edit"
              element={<EditClothing />}
            />

        <Route
          path="/outfit-generator"
          element={
            <ComingSoon
              title="AI Outfit Generator"
              description="Generate personalised outfit combinations for every occasion."
            />
          }
        />

        <Route
          path="/stylist"
          element={
            <ComingSoon
              title="AI Stylist"
              description="Your personal fashion assistant for everyday styling advice."
            />
          }
        />

        <Route
          path="/saved-outfits"
          element={
            <ComingSoon
              title="Saved Outfits"
              description="Keep all your favourite outfit combinations in one place."
            />
          }
        />

        <Route
          path="/calendar"
          element={
            <ComingSoon
              title="Outfit Calendar"
              description="Plan your outfits ahead and simplify your daily routine."
            />
          }
        />

        <Route
          path="/analytics"
          element={
            <ComingSoon
              title="Wardrobe Analytics"
              description="Understand your wardrobe and discover your most-used clothing items."
            />
          }
        />

            <Route
              path="/profile"
              element={<Profile />}
            />

        <Route
          path="/settings"
          element={
            <ComingSoon
              title="Settings"
              description="Customise your StyleMate AI experience."
            />
          }
        />

      </Route>
    </Route>
      </Route>

    <Route
      path="*"
      element={<Navigate to="/" replace />}
    />
  </Routes>
);
};

export default App;