const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  skills: [{
    type: String
  }],
  icon: {
    type: String,
    default: 'Code'
  },
  level: {
    type: String,
    default: 'Beginner friendly'
  }
}, { timestamps: true });

module.exports = mongoose.model('Career', careerSchema);