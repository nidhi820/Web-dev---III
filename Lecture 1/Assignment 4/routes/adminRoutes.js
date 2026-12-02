const express = require("express");
const router = express.Router();

const {
    authMiddleware,
    adminMiddleware
} = require("../middleware/auth");

router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    (req, res) => {
        res.json({
            message: "Welcome Admin! Access Granted.",
            user: req.user
        });
    }
);

module.exports = router;