import User from "../models/User.js";

const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password").lean();
  if (!users.length) return res.status(403).json({ message: "No users found" });
  res.json(users);
};

export { getAllUsers };
