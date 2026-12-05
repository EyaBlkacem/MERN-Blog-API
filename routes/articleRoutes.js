const express = require('express');
const router = express.Router();
const { getAllArticles, createArticle, getArticleById, updateArticle, deleteArticle, getMyArticles } = require('../controllers/articleController');
const { protect } = require('../Middlewares/authMiddleware');

router.get('/', getAllArticles);
router.get('/my-articles', protect, getMyArticles); // must be before /:id
router.get('/:id', getArticleById);
router.post('/', protect, createArticle);
router.put('/:id', protect, updateArticle);
router.delete('/:id', protect, deleteArticle);

module.exports = router;
