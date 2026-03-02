import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { email, password, ...rest } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check if email exists
    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({
      email: normalizedEmail,
      password: hashedPassword,
      ...rest
    });

    const savedUser = await newUser.save();

    // Remove password
    const { password: _, ...userWithoutPassword } =
      savedUser.toObject();

    res.status(201).json({
      message: "User registered successfully",
      user: userWithoutPassword
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    res.status(500).json({
      message: error.message
    });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
      email: normalizedEmail
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    // Generate token
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email
      },
      "abc", // 👉 replace with process.env.JWT_SECRET
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      _id: user._id,
      name: user.name,
      email: user.email,
      usertype: user.usertype
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};