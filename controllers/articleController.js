const Article = require('../models/Article');

const makeSlug = (text) =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getPublicArticles = async (req, res) => {
  try {
    const articles = await Article.find({ status: 'active' }).sort({
      createdAt: -1,
    });

    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDashboardArticles = async (req, res) => {
  try {
    const articles = await Article.find().sort({
      createdAt: -1,
    });

    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getArticleBySlug = async (req, res) => {
  try {
    const article = await Article.findOne({
      slug: req.params.slug,
    });

    if (!article) {
      return res.status(404).json({
        message: 'Article not found.',
      });
    }

    res.json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createArticle = async (req, res) => {
  try {
    const { title, slug, preview, paragraphs, author, status } = req.body;

    if (!title || !preview) {
      return res.status(400).json({
        message: 'Title and preview are required.',
      });
    }

    const finalSlug = slug ? makeSlug(slug) : makeSlug(title);

    const existingArticle = await Article.findOne({
      slug: finalSlug,
    });

    if (existingArticle) {
      return res.status(400).json({
        message: 'Article slug already exists.',
      });
    }

    const article = await Article.create({
      title,
      slug: finalSlug,
      preview,
      paragraphs: Array.isArray(paragraphs)
        ? paragraphs
        : String(paragraphs || '')
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean),
      author: author || 'MJ Lifting Club',
      status: status || 'active',
    });

    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateArticle = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.slug) {
      updateData.slug = makeSlug(updateData.slug);
    }

    if (typeof updateData.paragraphs === 'string') {
      updateData.paragraphs = updateData.paragraphs
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean);
    }

    const article = await Article.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!article) {
      return res.status(404).json({
        message: 'Article not found.',
      });
    }

    res.json(article);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: 'Article not found.',
      });
    }

    res.json({
      message: 'Article deleted successfully.',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPublicArticles,
  getDashboardArticles,
  getArticleBySlug,
  createArticle,
  updateArticle,
  deleteArticle,
};