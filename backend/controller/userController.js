
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        const existinguser = await User.findOne({ email });

        console.log(existinguser);

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Already user exists",
                data: email
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age,
                role: data.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Email not found"
            });
        }

        const validpassword = await bcrypt.compare(password, user.password);

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password Incorrect"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        console.log(token);

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = { registerUser, loginUser };
