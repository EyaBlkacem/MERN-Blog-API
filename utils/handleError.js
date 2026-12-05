function handleError(err, res) {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({
      message: 'Identifiant de ressource invalide (format ObjectId attendu)'
    });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Cet email est deja utilise' });
  }
  return res.status(500).json({ message: err.message });
}

module.exports = handleError;
