const express = require("express");
const router = express.Router();
const { registerUser, loginUser,  getUsers } = require("../controllers/authController");
const protect  = require ("../middleware/authMiddleware.js");
const  admin  = require ("../middleware/adminMiddleware.js");
const validate = require("../middleware/validate.js");
const userSchema = require("../Validations/user.validation.js")

router.post("/register",validate(userSchema), registerUser);
router.post('/login', loginUser);
router.get('/users', protect , admin ,getUsers);

module.exports = router;
