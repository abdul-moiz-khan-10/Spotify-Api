import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        requird: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    imageUrl: {
        type: String,
        requird: true
    },
    refreshToken: {
        type: String,
    }
}, { timestamps: true });

userSchema.pre('save', function (next) {
    if (!this.isModified('password')) return next();
    // Hash the password here if needed
    this.password = bcrypt.hash(this.password, 10, (err, hash) => {
        if (err) return next(err);
        this.password = hash;
        next();
    });
})

userSchema.methods.camparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.ganerateAccessToken = function () {
    return jwt.sign({
        _id: this._id,
    }, process.env.JWT_ACCESS_TOKEN_SECRET, {
        expiresIn: '1d'
    });
}

userSchema.methods.genarateRefreshToken = function () {
    return jwt.sign({
        _id: this._id,
    }, process.env.JWT_REFRESH_TOKEN_SECRET, {
        expiresIn: '7d'
    });
}

export const User = mongoose.model('User', userSchema)