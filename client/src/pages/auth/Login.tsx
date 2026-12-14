import { useState } from "react";
import type { FormEvent } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  Eye,
  EyeOff,
  LoaderCircle,
  ArrowRight,
} from "lucide-react";

import toast from "react-hot-toast";

import AuthLayout from "../../components/auth/AuthLayout";

import { useLoginMutation } from "../../features/auth/authApi";
import { setCredentials } from "../../features/auth/authSlice";
import { useAppDispatch } from "../../app/hooks";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [login, { isLoading }] =
    useLoginMutation();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const response = await login({
        email: formData.email.trim(),
        password: formData.password,
      }).unwrap();

      dispatch(setCredentials(response.user));

      toast.success("Welcome back!");

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      const err = error as {
        data?: { message?: string };
      };

      toast.error(
        err.data?.message || "Login failed"
      );
    }
  };

  return (
    <AuthLayout>
      <h1 className="font-display text-4xl font-semibold">
        Welcome back
      </h1>

      <p className="mt-3 text-stone-500">
        Sign in to your personal stylist.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
      >
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium mb-2"
          >
            Email address
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-sage focus:ring-2 focus:ring-sage/30"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium mb-2"
          >
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 pr-12 outline-none focus:border-sage focus:ring-2 focus:ring-sage/30"
            />

            <button
              type="button"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-xl bg-charcoal text-white py-3.5 flex items-center justify-center gap-2 hover:bg-stone-700 transition disabled:opacity-60"
        >
          {isLoading ? (
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
          ) : (
            <>
              Sign in
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-500">
        New to StyleMate?{" "}
        <Link
          to="/register"
          className="font-semibold text-charcoal hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;