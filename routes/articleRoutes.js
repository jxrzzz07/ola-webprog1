const express = require('express');

const {
  getPublicArticles,
  getDashboardArticles,
  getArticleBySlug,
  createArticle,
  updateArticle,
  deleteArticle,
} = require('../controllers/articleController');

const router = express.Router();

router.get('/', getPublicArticles);
router.get('/dashboard', getDashboardArticles);
router.post('/', createArticle);
router.get('/:slug', getArticleBySlug);
router.route('/:id').put(updateArticle).delete(deleteArticle);

module.exports = router;