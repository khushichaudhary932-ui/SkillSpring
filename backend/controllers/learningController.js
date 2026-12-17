
const LearningProgress = require('../models/LearningProgress');
const User = require('../models/User');

const careerStages = {
  'Frontend Developer': 5,
  'Backend Developer': 5,
  'Data Analyst': 5,
  'UI/UX Designer': 5,
  'Software Tester': 5,
  'Business Analyst': 6
};

const getCareerKey = (career) =>
  career.replace(/[^a-zA-Z0-9]/g, '');

const getLearningData = (learning) => {
  const career = learning.selectedCareer;
  const key = getCareerKey(career);
  const completedStages = learning.careerProgress.get(key) || [];
  const totalStages = careerStages[career] || 5;

  return {
    ...learning.toObject(),
    completedStages,
    totalStages,
    completedStagesCount: completedStages.length,
    remainingStages: totalStages - completedStages.length,
    percentage: Math.round(
      (completedStages.length / totalStages) * 100
    )
  };
};

const getLearningProgress = async (req, res) => {
  try {
    let learning = await LearningProgress.findOne({
      user: req.user.id
    });

    if (!learning) {
      learning = await LearningProgress.create({
        user: req.user.id
      });
    }

    res.json({
      success: true,
      learning: getLearningData(learning)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateSelectedCareer = async (req, res) => {
  try {
    const { selectedCareer } = req.body;

    if (!careerStages[selectedCareer]) {
      return res.status(400).json({
        success: false,
        message: 'Invalid career selected.'
      });
    }

    let learning = await LearningProgress.findOne({
      user: req.user.id
    });

    if (!learning) {
      learning = new LearningProgress({
        user: req.user.id
      });
    }

    learning.selectedCareer = selectedCareer;

    const key = getCareerKey(selectedCareer);

    if (!learning.careerProgress.has(key)) {
      learning.careerProgress.set(key, []);
    }

    await learning.save();

    await User.findByIdAndUpdate(req.user.id, {
      careerInterest: selectedCareer
    });

    res.json({
      success: true,
      message: 'Career updated successfully.',
      learning: getLearningData(learning)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateRoadmapProgress = async (req, res) => {
  try {
    const { completedStages } = req.body;

    if (!Array.isArray(completedStages)) {
      return res.status(400).json({
        success: false,
        message: 'Completed stages must be an array.'
      });
    }

    const learning = await LearningProgress.findOne({
      user: req.user.id
    });

    if (!learning) {
      return res.status(404).json({
        success: false,
        message: 'Learning progress not found.'
      });
    }

    const career = learning.selectedCareer;
    const totalStages = careerStages[career];

    const validStages = [
      ...new Set(
        completedStages.filter(
          stage =>
            Number.isInteger(stage) &&
            stage >= 0 &&
            stage < totalStages
        )
      )
    ];

    const key = getCareerKey(career);

    learning.careerProgress.set(key, validStages);
    await learning.save();

    res.json({
      success: true,
      message: 'Roadmap progress saved.',
      learning: getLearningData(learning)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const addGoal = async (req, res) => {
  try {
    const { title, description, linkedStage } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Goal title is required.'
      });
    }

    let learning = await LearningProgress.findOne({
      user: req.user.id
    });

    if (!learning) {
      learning = new LearningProgress({
        user: req.user.id
      });
    }

    learning.goals.push({
      title: title.trim(),
      description: description || '',
      linkedStage: Number.isInteger(linkedStage)
        ? linkedStage
        : null
    });

    await learning.save();

    res.status(201).json({
      success: true,
      message: 'Goal added successfully.',
      learning: getLearningData(learning)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateGoal = async (req, res) => {
  try {
    const { completed } = req.body;

    const learning = await LearningProgress.findOne({
      user: req.user.id
    });

    if (!learning) {
      return res.status(404).json({
        success: false,
        message: 'Learning progress not found.'
      });
    }

    const goal = learning.goals.id(req.params.goalId);

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Goal not found.'
      });
    }

    goal.completed = Boolean(completed);
    await learning.save();

    res.json({
      success: true,
      message: 'Goal updated successfully.',
      learning: getLearningData(learning)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getLearningProgress,
  updateSelectedCareer,
  updateRoadmapProgress,
  addGoal,
  updateGoal
};
