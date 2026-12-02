const express = require("express");
const router = express.Router();

const Note = require("../models/Note");
const { authMiddleware } = require("../middleware/auth");
const eventEmitter = require("../utils/events");

// CREATE NOTE
router.post("/", authMiddleware, async (req, res) => {
    try {
        const note = await Note.create({
            title: req.body.title,
            content: req.body.content,
            owner: req.user.id
        });

        eventEmitter.emit("noteCreated", note.title);

        res.status(201).json(note);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET ALL OWN NOTES
router.get("/", authMiddleware, async (req, res) => {
    try {
        const notes = await Note.find({
            owner: req.user.id
        });

        res.json(notes);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// UPDATE NOTE
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.id
            },
            {
                title: req.body.title,
                content: req.body.content
            },
            { new: true }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.json({
            message: "Note updated",
            note
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// DELETE NOTE
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;