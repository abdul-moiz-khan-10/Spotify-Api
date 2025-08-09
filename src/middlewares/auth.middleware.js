import jwt from 'jsonwebtoken'
import { User } from '../models/user.model.js'



export const protectRout = async (req, res, next) => {
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")

        if (!token) {
            res.status(401).json({ message: "unauthorized request" })
        }

        const decodedToken = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET)

        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")

        if (!user) {
            res.status(401).json({ message: "invalid Access Token" })
        }

        req.user = user
        next()
    } catch (error) {
        console.log("invalid access token", error.message)
        res.status(401).json({ message: "invalid access Token" })
    }
}


export const adminRout = (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied, admin only" })
    }
    next()
}