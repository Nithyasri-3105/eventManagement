const User = require("../models/user");

const getstudents = async (req, res) => {

    try {
        const students = await User.find({ role: "student" }).select("-password");

        res.status(200).json({
            success: true,
            message: "Students data fetched",
            data: students
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getstudentbyId = async (req, res) => {

    try {
        const studentdata = await User.findById(req.user.id).select("-password")

        res.status(200).json({
            success: true,
            message: "Student data fetched",
            data: studentdata
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = { getstudents, getstudentbyId };
