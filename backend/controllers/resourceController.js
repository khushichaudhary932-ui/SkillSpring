
const Resource = require('../models/Resource');

const resourceData = [
  {
    career: 'Frontend Developer',
    title: 'HTML & CSS',
    category: 'Frontend',
    description: 'Learn website structure and styling.',
    url: 'https://developer.mozilla.org/en-US/docs/Learn',
    icon: 'Code'
  },
  {
    career: 'Frontend Developer',
    title: 'JavaScript',
    category: 'Programming',
    description: 'Learn JavaScript from fundamentals to advanced concepts.',
    url: 'https://javascript.info/',
    icon: 'FileCode2'
  },
  {
    career: 'Frontend Developer',
    title: 'React',
    category: 'Frontend',
    description: 'Learn components, props, hooks and state.',
    url: 'https://react.dev/learn',
    icon: 'Code'
  },
  {
    career: 'Frontend Developer',
    title: 'Bootstrap',
    category: 'Frontend',
    description: 'Build responsive websites.',
    url: 'https://getbootstrap.com/docs/',
    icon: 'Palette'
  },
  {
    career: 'Backend Developer',
    title: 'Node.js',
    category: 'Backend',
    description: 'Learn server-side JavaScript.',
    url: 'https://nodejs.org/en/learn',
    icon: 'Database'
  },
  {
    career: 'Backend Developer',
    title: 'Express.js',
    category: 'Backend',
    description: 'Build APIs using Express.',
    url: 'https://expressjs.com/',
    icon: 'Code'
  },
  {
    career: 'Backend Developer',
    title: 'MongoDB',
    category: 'Database',
    description: 'Learn document databases and MongoDB queries.',
    url: 'https://www.mongodb.com/docs/',
    icon: 'Database'
  },
  {
    career: 'Data Analyst',
    title: 'Python',
    category: 'Programming',
    description: 'Learn Python for data analysis.',
    url: 'https://docs.python.org/3/tutorial/',
    icon: 'Code'
  },
  {
    career: 'Data Analyst',
    title: 'Pandas',
    category: 'Data Analysis',
    description: 'Explore and analyse datasets.',
    url: 'https://pandas.pydata.org/docs/',
    icon: 'Database'
  },
  {
    career: 'Data Analyst',
    title: 'Power BI',
    category: 'Visualization',
    description: 'Learn data modelling and visualization.',
    url: 'https://learn.microsoft.com/en-us/power-bi/',
    icon: 'Palette'
  },
  {
    career: 'UI/UX Designer',
    title: 'Figma Learn',
    category: 'Design',
    description: 'Learn interface design and prototyping.',
    url: 'https://help.figma.com/',
    icon: 'Palette'
  },
  {
    career: 'UI/UX Designer',
    title: 'Design Principles',
    category: 'Design',
    description: 'Learn core visual design principles.',
    url: 'https://www.interaction-design.org/',
    icon: 'BookOpen'
  },
  {
    career: 'Software Tester',
    title: 'Software Testing',
    category: 'Testing',
    description: 'Learn software testing fundamentals.',
    url: 'https://www.guru99.com/software-testing.html',
    icon: 'BookOpen'
  },
  {
    career: 'Software Tester',
    title: 'Selenium',
    category: 'Automation',
    description: 'Learn browser automation.',
    url: 'https://www.selenium.dev/documentation/',
    icon: 'Code'
  },
  {
    career: 'Business Analyst',
    title: 'Business Analysis',
    category: 'Analysis',
    description: 'Explore business analysis concepts.',
    url: 'https://www.iiba.org/',
    icon: 'BookOpen'
  },
  {
    career: 'Business Analyst',
    title: 'Excel',
    category: 'Tools',
    description: 'Learn spreadsheet analysis.',
    url: 'https://support.microsoft.com/excel',
    icon: 'Database'
  }
];

const getResources = async (req, res) => {
  try {
    const { career, search } = req.query;

    if (!career) {
      return res.status(400).json({
        success: false,
        message: 'Career is required.'
      });
    }

    for (const item of resourceData) {
      await Resource.updateOne(
        { career: item.career, title: item.title },
        { $setOnInsert: item },
        { upsert: true }
      );
    }

    const filter = { career };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const resources = await Resource.find(filter).sort({ title: 1 });

    res.json({
      success: true,
      resources
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getResources };
