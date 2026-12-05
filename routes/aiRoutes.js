const express = require('express');
const { protect } = require('../Middlewares/authMiddleware');
const { genererBrouillon, resumerArticle } = require('../services/geminiService');

const router = express.Router();

// 1. POST /api/ai/draft (protegee par le middleware JWT protect)
router.post('/draft', protect, async (req, res) => {
  const { titre } = req.body;
  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Titre requis (3 caracteres min).' });
  }
  try {
    const brouillon = await genererBrouillon(titre.trim());
    res.status(200).json({ brouillon });
  } catch (err) {
    res.status(502).json({ message: 'Erreur lors de la generation Gemini.' });
  }
});

// 2. POST /api/ai/summarize (synthese JSON en 3 points cles pour ArticleDetail.jsx)
router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body;
  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Contenu trop court pour un resume.' });
  }
  try {
    const synthese = await resumerArticle(titre || 'Article MERN', contenu.trim());
    res.status(200).json(synthese);
  } catch (err) {
    res.status(502).json({ message: 'Erreur lors de la synthese Gemini.' });
  }
});

module.exports = router;