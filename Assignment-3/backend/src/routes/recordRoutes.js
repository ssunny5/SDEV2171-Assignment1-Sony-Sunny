const express = require('express');
const {
  getEntries,
  createEntry,
  updateEntry,
  deleteEntry,
} = require('../controllers/recordController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);
router.get('/', getEntries);
router.post('/', createEntry);
router.put('/:id', updateEntry);
router.delete('/:id', deleteEntry);

module.exports = router;
