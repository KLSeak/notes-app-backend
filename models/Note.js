const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    folder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Folder",
      default: null,
    },
    title: { type: String, default: "Untitled", trim: true },
    content: { type: Object, default: {} }, // JSON from TipTap / BlockNote
    plainText: { type: String, default: "" }, // used for search
    tags: [{ type: String, trim: true }],
    pinned: { type: Boolean, default: false },
    deleted: { type: Boolean, default: false }, // soft delete (helps offline sync)
    clientId: { type: String, index: true }, // ID created offline, used later for sync
  },
  { timestamps: true }
);

// Full-text search on title + plainText
noteSchema.index({ title: "text", plainText: "text" });

module.exports = mongoose.model("Note", noteSchema);