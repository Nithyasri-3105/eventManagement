const express = require("express")
const router = express.Router();

const { getstudents,getstudentbyId} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


router.get("/getstudents",
    authmiddleware,
    authorizedrole("admin"),
    getstudents
)

router.get("/getstudentbyid",
    authmiddleware,
    getstudentbyId
)

module.exports=router;
