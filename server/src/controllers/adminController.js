import { User } from "../models/User.js";
import { Resume } from "../models/Resume.js";
import { asyncHandler } from "../middleware/error.js";

export const getStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalResumes] = await Promise.all([
    User.countDocuments(),
    Resume.countDocuments(),
  ]);

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [newUsersLastWeek, newResumesLastWeek] = await Promise.all([
    User.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
    Resume.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
  ]);

  res.json({
    success: true,
    stats: {
      totalUsers,
      totalResumes,
      newUsersLastWeek,
      newResumesLastWeek,
    },
  });
});

export const getUsers = asyncHandler(async (req, res) => {
  const [users, resumes] = await Promise.all([
    User.find().sort("-createdAt"),
    Resume.aggregate([{ $group: { _id: "$user", count: { $sum: 1 } } }]),
  ]);

  const resumeCountMap = {};
  resumes.forEach((r) => {
    resumeCountMap[r._id.toString()] = r.count;
  });

  const formattedUsers = users.map((user) => {
    const u = user.toSafeJSON();
    u.resumeCount = resumeCountMap[u.id.toString()] || 0;
    return u;
  });

  res.json({ success: true, users: formattedUsers });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({ message: "You cannot delete your own admin account" });
  }

  await Promise.all([
    Resume.deleteMany({ user: user._id }),
    User.findByIdAndDelete(user._id),
  ]);

  res.json({
    success: true,
    message: "User and their resumes deleted successfully",
  });
});
