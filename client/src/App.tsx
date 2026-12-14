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

      <Route element={<PublicRoute />}>
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
};

export default App;