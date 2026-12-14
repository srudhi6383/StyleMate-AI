import {
  Navigate,
  Outlet,
} from "react-router-dom";

import { useAppSelector } from "../app/hooks";

const OnboardingGuard = () => {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return <Outlet />;
};

export default OnboardingGuard;