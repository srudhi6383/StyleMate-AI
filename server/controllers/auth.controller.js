import User from "../models/user.model.js";
import generateToken, {
  getCookieOptions,
} from "../utils/generateToken.js";

const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  preferences: user.preferences,
  isOnboarded: user.isOnboarded,
  createdAt: user.createdAt,
});

// REGISTER USER
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters and at most 72 bytes",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
    });

    generateToken(res, user._id);

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// LOGIN USER
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (
      !user ||
      !(await user.comparePassword(password))
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    generateToken(res, user._id);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// LOGOUT USER
export const logout = (req, res) => {
  res.clearCookie(
    "stylemate_token",
    getCookieOptions()
  );

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

// GET CURRENT USER
export const getMe = (req, res) => {
  return res.status(200).json({
    success: true,
    user: formatUser(req.user),
  });
};