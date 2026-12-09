const express = require("express");

const {
    register,
    login,
    getProfile,
    updateProfile,
    deleteUser
} = require("../controllers/authControllers");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Public Routes
router.post("/register", register);
router.post("/login", login);

// Protected Routes
router.get("/profile/:id", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.delete("/delete", authMiddleware, deleteUser);

module.exports = router;