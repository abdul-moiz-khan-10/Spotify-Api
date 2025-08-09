import { User } from "../models/user.model.js";

export const getUsers = async (req, res) => {
    try {
        const currentUser = req.user;
        const users = await User.find({ _id: { $ne: currentUser._id } }).select("-password ");

        res.status(200).json(users);
    } catch (error) {
        console.log("Error fetching users:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}
