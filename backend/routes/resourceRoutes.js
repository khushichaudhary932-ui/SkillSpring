const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const { getResources } = require('../controllers/resourceController');

router.use(authMiddleware);
router.get('/', getResources);

module.exports = router;
