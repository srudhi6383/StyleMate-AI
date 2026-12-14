import { useState } from "react";
import type { FormEvent } from "react";

import { Link } from "react-router-dom";

import {
  UserRound,
  Pencil,
  Save,
  LoaderCircle,
  Sparkles,
  Palette,
  Shirt,
  Target,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  useAppSelector,
  useAppDispatch,
} from "../app/hooks";

import { setCredentials } from "../features/auth/authSlice";
import { useUpdateProfileMutation } from "../features/user/userApi";
import { COLOR_OPTIONS } from "../constants/styleOptions";

const Profile = () => {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  const dispatch = useAppDispatch();

  const [name, setName] = useState(
    user?.name ?? ""
  );

  const [updateProfile, { isLoading }] =
    useUpdateProfileMutation();

  const initials = user?.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      name.trim().length < 2 ||
      name.trim().length > 50
    ) {
      toast.error(
        "Name must contain 2 to 50 characters"
      );
      return;
    }

    try {
      const response = await updateProfile({
        name: name.trim(),
      }).unwrap();

      dispatch(setCredentials(response.user));
      setName(response.user.name);

      toast.success("Profile updated successfully");
    } catch (error) {
      const err = error as {
        data?: { message?: string };
      };

      toast.error(
        err.data?.message ||
          "Unable to update profile"
      );
    }
  };

  const preferenceGroups = [
    {
      title: "Personal styles",
      icon: Sparkles,
      values: user?.preferences?.styles ?? [],
    },
    {
      title: "Clothing preferences",
      icon: Shirt,
      values:
        user?.preferences?.clothingPreferences ?? [],
    },
    {
      title: "Styling goals",
      icon: Target,
      values:
        user?.preferences?.stylingGoals ?? [],
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      <header>
        <h1 className="font-display text-4xl">
          My profile
        </h1>

        <p className="mt-3 text-stone-500">
          Manage your account and personalise
          your fashion experience.
        </p>
      </header>

      {/* Account information */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 md:p-8">

        <div className="flex items-center gap-3">
          <UserRound size={22} />

          <h2 className="font-display text-2xl">
            Personal information
          </h2>
        </div>

        <div className="my-8 flex items-center gap-5">

          {user?.avatar ? (
            <img
              src={user.avatar}
              alt="Profile"
              className="h-20 w-20 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-beige font-display text-3xl">
              {initials || "U"}
            </div>
          )}

          <div>
            <h3 className="font-display text-2xl">
              {user?.name}
            </h3>

            <p className="mt-1 break-all text-sm text-stone-500">
              {user?.email}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="profile-name"
              className="mb-2 block text-sm font-medium"
            >
              Full name
            </label>

            <input
              id="profile-name"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              required
              minLength={2}
              maxLength={50}
              className="w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-sage focus:ring-2 focus:ring-sage/30"
            />
          </div>

          <div>
            <label
              htmlFor="profile-email"
              className="mb-2 block text-sm font-medium"
            >
              Email address
            </label>

            <input
              id="profile-email"
              value={user?.email ?? ""}
              readOnly
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-stone-500"
            />

            <p className="mt-2 text-xs text-stone-400">
              Email changes are not currently supported.
            </p>
          </div>

          <button
            type="submit"
            disabled={
              isLoading ||
              name.trim() === user?.name
            }
            className="flex items-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-sm text-white disabled:opacity-40"
          >
            {isLoading ? (
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
            ) : (
              <Save size={17} />
            )}

            Save changes
          </button>
        </form>

      </section>

      {/* Style profile */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 md:p-8">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="font-display text-2xl">
              My style profile
            </h2>

            <p className="mt-2 text-sm text-stone-500">
              Used to personalise your AI recommendations.
            </p>
          </div>

          <Link
            to="/onboarding"
            className="flex items-center gap-2 rounded-xl border border-stone-200 px-4 py-3 text-sm hover:bg-ivory"
          >
            <Pencil size={16} />
            Edit preferences
          </Link>

        </div>

        <div className="mt-8 space-y-8">

          {preferenceGroups.map((group) => (
            <div key={group.title}>

              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                <group.icon size={18} />
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.values.length > 0 ? (
                  group.values.map((value) => (
                    <span
                      key={value}
                      className="rounded-full bg-sage/20 px-4 py-2 text-sm"
                    >
                      {value}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-stone-400">
                    No preferences selected.
                  </p>
                )}
              </div>

            </div>
          ))}

          {/* Favourite colours */}
          <div>

            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
              <Palette size={18} />
              Favourite colours
            </h3>

            <div className="flex flex-wrap gap-5">

              {COLOR_OPTIONS.filter((color) =>
                user?.preferences?.favoriteColors?.includes(
                  color.name
                )
              ).map((color) => (
                <div
                  key={color.name}
                  className="flex flex-col items-center gap-2"
                >
                  <span
                    style={{
                      backgroundColor: color.hex,
                    }}
                    className="h-12 w-12 rounded-full border border-stone-200"
                  />

                  <span className="text-xs text-stone-500">
                    {color.name}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Profile;