import {
  Menu,
  LogOut,
  ChevronDown,
  UserRound,
  Settings,
} from "lucide-react";

import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  useAppDispatch,
  useAppSelector,
} from "../../app/hooks";

import { useLogoutMutation } from "../../features/auth/authApi";
import { clearCredentials } from "../../features/auth/authSlice";
import { baseApi } from "../../services/baseApi";

import {
  mainNavigation,
  accountNavigation,
} from "../../constants/navigation";

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);

  const [logout, { isLoading }] = useLogoutMutation();

  const currentPage = [
    ...mainNavigation,
    ...accountNavigation,
  ].find((item) => item.path === location.pathname);

  const initials = user?.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  const handleLogout = async () => {
    try {
      await logout().unwrap();

      dispatch(clearCredentials());
      dispatch(baseApi.util.resetApiState());

      toast.success("Logged out successfully");

      navigate("/login", { replace: true });
    } catch {
      toast.error("Unable to log out");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-stone-200 bg-ivory/95 px-5 backdrop-blur-lg md:px-8">

      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 hover:bg-white lg:hidden"
        >
          <Menu size={23} />
        </button>

        <h1 className="text-sm font-medium text-stone-600 md:text-base">
          {currentPage?.label || "My Workspace"}
        </h1>
      </div>

      <div className="relative">

        <button
          onClick={() => setProfileOpen(!profileOpen)}
          aria-expanded={profileOpen}
          aria-label="Account menu"
          className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-white"
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-beige text-sm font-semibold">
              {initials || "U"}
            </div>
          )}

          <div className="hidden text-left sm:block">
            <p className="max-w-32 truncate text-sm font-semibold">
              {user?.name}
            </p>
            <p className="text-xs text-stone-500">
              My account
            </p>
          </div>

          <ChevronDown size={16} />
        </button>

        {profileOpen && (
          <>
            <button
              aria-label="Close account menu"
              onClick={() => setProfileOpen(false)}
              className="fixed inset-0 z-10 cursor-default"
            />

            <div className="absolute right-0 z-20 mt-3 w-56 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg">

              <div className="border-b border-stone-100 px-3 py-3">
                <p className="truncate text-sm font-semibold">
                  {user?.name}
                </p>

                <p className="mt-1 truncate text-xs text-stone-500">
                  {user?.email}
                </p>
              </div>

              <Link
                to="/profile"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-ivory"
              >
                <UserRound size={17} />
                My profile
              </Link>

              <Link
                to="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-ivory"
              >
                <Settings size={17} />
                Settings
              </Link>

              <button
                onClick={handleLogout}
                disabled={isLoading}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                <LogOut size={17} />
                {isLoading ? "Signing out..." : "Logout"}
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;