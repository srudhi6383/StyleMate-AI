import { useNavigate } from "react-router-dom";
import { LogOut, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

import {
  useAppDispatch,
  useAppSelector,
} from "../app/hooks";

import { useLogoutMutation } from "../features/auth/authApi";
import { clearCredentials } from "../features/auth/authSlice";
import { baseApi } from "../services/baseApi";

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const [logout, { isLoading }] =
    useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout().unwrap();

      dispatch(clearCredentials());
      dispatch(baseApi.util.resetApiState());

      toast.success("Logged out successfully");

      navigate("/login", {
        replace: true,
      });
    } catch {
      toast.error("Unable to log out");
    }
  };

  return (
    <main className="min-h-screen bg-ivory p-6 md:p-12">
      <header className="flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl">
          StyleMate AI
        </h1>

        <button
          onClick={handleLogout}
          disabled={isLoading}
          className="flex items-center gap-2 bg-charcoal text-white px-5 py-2.5 rounded-xl disabled:opacity-60"
        >
          <LogOut size={18} />

          {isLoading ? "Signing out..." : "Logout"}
        </button>
      </header>

      <section className="mt-16 max-w-2xl">
        <Sparkles
          size={40}
          className="text-charcoal mb-6"
        />

        <h2 className="font-display text-4xl md:text-5xl">
          Hello, {user?.name}!
        </h2>

        <p className="mt-4 text-stone-500">
          Ready to discover your personal style?
        </p>

        <div className="mt-8 bg-white border border-stone-200 rounded-2xl p-6">
          <h3 className="font-semibold">
            Authentication successful
          </h3>

          <p className="mt-3 text-sm">
            Name: {user?.name}
          </p>

          <p className="mt-2 text-sm">
            Email: {user?.email}
          </p>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;