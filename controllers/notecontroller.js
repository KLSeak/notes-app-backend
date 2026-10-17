const Note = require("../models/Note");

// GET /api/notes?folder=<id>&q=<search>&tag=<tag>
exports.getNotes = async (req, res) => {
  try {
    const { folder, q, tag } = req.query;
    const filter = { user: req.user.id, deleted: false };

    if (folder) filter.folder = folder;
    if (tag) filter.tags = tag;
    if (q) filter.$text = { $search: q };

    const notes = await Note.find(filter)
      .select("-content") // keep the list light; load content when opening a note
      .sort({ pinned: -1, updatedAt: -1 });

    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notes" });
  }
};

// GET /api/notes/:id
exports.getNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user.id,
      deleted: false,
    });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch note" });
  }
};

// POST /api/notes
exports.createNote = async (req, res) => {
  try {
    const { title, content, plainText, folder, tags, clientId } = req.body;
    const note = await Note.create({
      user: req.user.id,
      title,
      content,
      plainText,
      folder,
      tags,
      clientId,
    });
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ message: "Failed to create note" });
  }
};

// PUT /api/notes/:id  (used by autosave)
exports.updateNote = async (req, res) => {
  try {
    const allowed = ["title", "content", "plainText", "folder", "tags", "pinned"];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id, deleted: false },
      updates,
      { new: true }
    );
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    res.status(400).json({ message: "Failed to update note" });
  }
};

// DELETE /api/notes/:id  (soft delete)
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { deleted: true },
      { new: true }
    );
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete note" });
  }
};