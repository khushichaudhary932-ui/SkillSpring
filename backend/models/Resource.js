
const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  career: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: 'Learning'
  },
  description: {
    type: String,
    default: ''
  },
  url: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: 'BookOpen'
  }
}, { timestamps: true });

resourceSchema.index({ career: 1, title: 1 }, { unique: true });

module.exports = mongoose.model('Resource', resourceSchema);
