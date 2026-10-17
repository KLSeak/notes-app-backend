const Folder = require("../models/Folder");
const Note = require("../models/Note");

// GET /api/folders
exports.getFolders = async (req, res) => {
  try {
    const folders = await Folder.find({ user: req.user.id }).sort({ name: 1 });
    res.json(folders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch folders" });
  }
};

// POST /api/folders
exports.createFolder = async (req, res) => {
  try {
    const { name, parent } = req.body;
    const folder = await Folder.create({ user: req.user.id, name, parent });
    res.status(201).json(folder);
  } catch (err) {
    res.status(400).json({ message: "Failed to create folder" });
  }
};

// PUT /api/folders/:id
exports.updateFolder = async (req, res) => {
  try {
    const updates = {};
    if (req.body.name !== undefined) updates.name = req.body.name;
    if (req.body.parent !== undefined) updates.parent = req.body.parent;

    const folder = await Folder.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updates,
      { new: true }
    );
    if (!folder) return res.status(404).json({ message: "Folder not found" });
    res.json(folder);
  } catch (err) {
    res.status(400).json({ message: "Failed to update folder" });
  }
};

// DELETE /api/folders/:id  (notes and sub-folders move to the top level)
exports.deleteFolder = async (req, res) => {
  try {
    const folder = await Folder.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!folder) return res.status(404).json({ message: "Folder not found" });

    await Note.updateMany({ user: req.user.id, folder: folder._id }, { folder: null });
    await Folder.updateMany({ user: req.user.id, parent: folder._id }, { parent: null });

    res.json({ message: "Folder deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete folder" });
  }
};