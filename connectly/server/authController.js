import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./userModel.js";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: "Name, email and password are required" });
    const oldUser = await User.findOne({ email: email.toLowerCase() });
    if (oldUser) return res.status(409).json({ success: false, message: "Email already registered" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, username: name.toLowerCase().replace(/\s+/g, ""), email: email.toLowerCase(), password: hashedPassword });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ success: true, token, user: userData(user) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Signup failed" });
  }
};

export const login = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email.toLowerCase() });
    if (!user) return res.status(401).json({ success: false, message: "Invalid email or password" });
    const correct = await bcrypt.compare(req.body.password, user.password);
    if (!correct) return res.status(401).json({ success: false, message: "Invalid email or password" });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ success: true, token, user: userData(user) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Login failed" });
  }
};

export const getMe = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, user: userData(user) });
};

export const getUsers = async (req, res) => {
  const users = await User.find({ _id: { $ne: req.userId } }).select("-password");
  res.json({ success: true, users });
};

function userData(user) {
  return { id: user._id, name: user.name, username: user.username, email: user.email, bio: user.bio, avatar: user.profilePicture };
}
