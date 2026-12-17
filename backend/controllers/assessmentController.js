const Assessment = require('../models/Assessment');

const skillNames = [
  'HTML',
  'CSS',
  'JavaScript',
  'Bootstrap',
  'React.js',
  'Node.js',
  'Express.js',
  'SQL',
  'Python',
  'Git'
];

// SAVE OR UPDATE ASSESSMENT
exports.saveAssessment = async (req, res) => {
  try {
    const { levels } = req.body;

    if (!levels || typeof levels !== 'object' || Array.isArray(levels)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid skill levels.'
      });
    }

    const allowedLevels = ['Beginner', 'Intermediate', 'Advanced'];

    for (const [skill, level] of Object.entries(levels)) {
      if (!skillNames.includes(skill) || !allowedLevels.includes(level)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid skill or assessment level.'
        });
      }
    }

    const assessed = Object.keys(levels).length;

    const percentage = Math.round(
      (assessed / skillNames.length) * 100
    );

    const assessment = await Assessment.findOneAndUpdate(
      { user: req.user.id || req.user._id },
      {
        user: req.user.id || req.user._id,
        levels,
        percentage
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: 'Assessment saved successfully!',
      assessment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SAVED ASSESSMENT
exports.getAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      user: req.user.id || req.user._id
    });

    res.status(200).json({
      success: true,
      assessment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};