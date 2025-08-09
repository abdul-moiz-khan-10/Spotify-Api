import { User } from '../models/user.model.js'


const ganerateToken = async (res, userId) => {
    try {
        const user = await User.findById(userId)
        const accessToken = await user.ganerateAccessToken()
        const refreshToken = await user.genarateRefreshToken()

        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })

        return { accessToken, refreshToken }
    } catch (error) {
        res.status(500).json({ message: "Something went wrong while ganereting accessToken and refreshToken" })
    }
}

export const singup = async (req, res) => {
    const { firstName, lastName, password, email } = req.body;
    try {
        if (!firstName || !lastName || !password || !email) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (firstName.trim() === "" || lastName.trim() === "" || password.trim() === "" || email.trim() === "") {
            return res.status(400).json({ message: "Fields cannot be empty" });
        }

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const profileAvatar = `https://ui-avatars.com/api/?name=${firstName}+${lastName}&&background=random`

        const user = await User.create({
            fullName: `${firstName} ${lastName}`,
            password,
            email,
            imageUrl: profileAvatar
        })

        const createUser = await User.findById(user._id).select("-password -refreshToken")

        if (!createUser) {
            res.status(500).json({ message: "Something went wrong while creating user" })
        }

        res.status(201).json(createUser, {
            message: "user created successfully"
        })

    } catch (error) {
        console.log("internal server error", error.message)
        res.status(500).json({ message: "internal server error while creating user" })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        if (email.trim() === "" || password.trim() === "") {
            return res.status(400).json({ message: "Fields cannot be empty" });
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: "Invalid email or password" });
        }

        const matchPassword = await user.camparePassword(password);
        if (!matchPassword) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const { accessToken, refreshToken } = await ganerateToken(res, user._id);

        const loginUser = await User.findById(user._id).select("-password -refreshToken")

        const opthions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
        };

        res.cookie('refreshToken', refreshToken, opthions)
            .cookie('accessToken', accessToken, opthions)
            .status(200).json({
                loginUser,
                accessToken,
                refreshToken,
                message: "Login successful"
            });
    } catch (error) {
        console.log("internal server error", error.message);
        res.status(500).json({ message: "Internal server error while logging in" });
    }
}

export const logout = async (req, res) => {
    await User.findByIdAndUpdate(req.user._id, {
        $unset: {
            refreshToken: 1
        },

    },
        {
            new: true
        }
    )

    const opthions = {
        httpOnly: true,
        secure: true,
    }

    return res.status(200)
        .clearCookie('refreshToken', opthions)
        .clearCookie('accessToken', opthions)
        .json({ message: "logout successfully" })
}