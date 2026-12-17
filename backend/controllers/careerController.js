const Career = require('../models/Career');

const defaultCareers = [
  {
    title: 'Frontend Developer',
    category: 'Development',
    description: 'Build beautiful and responsive websites.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    icon: 'Code',
    level: 'Beginner friendly'
  },
  {
    title: 'Backend Developer',
    category: 'Development',
    description: 'Develop server-side applications and APIs.',
    skills: ['Node.js', 'Express', 'SQL', 'APIs'],
    icon: 'Database',
    level: 'Intermediate'
  },
  {
    title: 'Data Analyst',
    category: 'Data',
    description: 'Analyze data and discover useful insights.',
    skills: ['Excel', 'SQL', 'Python', 'Power BI'],
    icon: 'BarChart3',
    level: 'Beginner friendly'
  },
  {
    title: 'UI/UX Designer',
    category: 'Design',
    description: 'Create useful and engaging digital experiences.',
    skills: ['Figma', 'Wireframes', 'Prototyping'],
    icon: 'Palette',
    level: 'Creative'
  },
  {
    title: 'Software Tester',
    category: 'Quality',
    description: 'Improve software quality through testing.',
    skills: ['Manual Testing', 'Selenium', 'Java'],
    icon: 'ShieldCheck',
    level: 'Beginner friendly'
  },
  {
    title: 'Business Analyst',
    category: 'Business',
    description: 'Connect business needs with technology.',
    skills: ['Excel', 'SQL', 'Communication'],
    icon: 'Users',
    level: 'Analytical'
  }
];

exports.getCareers = async (req, res) => {
  try {
    let careers = await Career.find().sort({ title: 1 });

    if (careers.length === 0) {
      await Career.insertMany(defaultCareers);
      careers = await Career.find().sort({ title: 1 });
    }

    res.status(200).json({
      success: true,
      count: careers.length,
      careers
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to fetch career paths.',
      error: error.message
    });
  }
};