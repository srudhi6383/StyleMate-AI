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

import { useRegisterMutation } from "../../features/auth/authApi";
import { setCredentials } from "../../features/auth/authSlice";
import { useAppDispatch } from "../../app/hooks";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [register, { isLoading }] =
    useRegisterMutation();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (formData.name.trim().length < 2) {
      toast.error("Please enter a valid name");
      return;
    }

    if (formData.password.length < 8) {
      toast.error(
        "Password must contain at least 8 characters"
      );
      return;
    }

    if (
      new TextEncoder().encode(formData.password)
        .length > 72
    ) {
      toast.error("Password is too long");
      return;
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const response = await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      }).unwrap();

      dispatch(setCredentials(response.user));

      toast.success(
        "Welcome to StyleMate AI!"
      );

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      const err = error as {
        data?: { message?: string };
      };

      toast.error(
        err.data?.message ||
          "Registration failed"
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-sage focus:ring-2 focus:ring-sage/30";

  return (
    <AuthLayout>
      <h1 className="font-display text-4xl font-semibold">
        Find your style
      </h1>

      <p className="mt-3 text-stone-500">
        Your personal fashion journey starts here.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
      >
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium mb-2"
          >
            Full name
          </label>

          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={50}
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className={inputClass}
          />
        </div>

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
            className={inputClass}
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
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              required
              minLength={8}
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              className={`${inputClass} pr-12`}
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

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium mb-2"
          >
            Confirm password
          </label>

          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            required
            value={formData.confirmPassword}
            onChange={(e) =>
              setFormData({
                ...formData,
                confirmPassword: e.target.value,
              })
            }
            className={inputClass}
          />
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
              Create account
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-charcoal hover:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;