
const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  completed: {
    type: Boolean,
    default: false
  },
  linkedStage: {
    type: Number,
    default: null
  }
}, { timestamps: true });

const learningProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  selectedCareer: {
    type: String,
    default: 'Frontend Developer'
  },
  careerProgress: {
    type: Map,
    of: [Number],
    default: () => new Map()
  },
  goals: {
    type: [goalSchema],
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model(
  'LearningProgress',
  learningProgressSchema
);
