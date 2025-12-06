const express = require("express")
const Note = require("../models/Note")
const auth = require("../middleware/authMiddleware")
const router = express.Router()

router.post("/notes", auth, async (req, res) => {
    const note = await Note.create({
        title: req.body.title,
        content: req.body.content,
        user: req.user.id
    })
    res.json(note)
})

router.get("/notes", auth, async (req, res) => {
    const notes = await Note.find({ user: req.user.id })
    res.json(notes)
})

module.exports = router
