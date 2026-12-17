const express = require('express');

const router = express.Router();

const {
  saveAssessment,
  getAssessment
} = require('../controllers/assessmentController');

const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, getAssessment);

router.post('/', authMiddleware, saveAssessment);

module.exports = router;