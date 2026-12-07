const express = require("express");

const {
    register,
    login,
    getProfile,
    updateProfile
} = require("../controllers/authControllers");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Protected routes (middleware required)
router.get("/profile/:id ", getProfile)
router.put("/profile", updateProfile);

module.exports = router;



