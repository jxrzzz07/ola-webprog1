const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    preview: {
      type: String,
      required: true,
    },

    paragraphs: {
      type: [String],
      default: [],
    },

    author: {
      type: String,
      default: 'MJ Lifting Club',
    },

    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Article || mongoose.model('Article', articleSchema);