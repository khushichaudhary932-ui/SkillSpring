
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
  getLearningProgress,
  updateSelectedCareer,
  updateRoadmapProgress,
  addGoal,
  updateGoal
} = require('../controllers/learningController');

router.use(authMiddleware);

router.get('/', getLearningProgress);
router.put('/career', updateSelectedCareer);
router.put('/roadmap', updateRoadmapProgress);
router.post('/goals', addGoal);
router.put('/goals/:goalId', updateGoal);

module.exports = router;
