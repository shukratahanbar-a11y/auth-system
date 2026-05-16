const express = require("express");

const router = express.Router();

const {
    getProfile,
    getAllUsers
} = require("../controllers/userController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

router.get("/profile", protect, getProfile);

router.get("/all-users", protect, adminOnly, getAllUsers);

module.exports = router;