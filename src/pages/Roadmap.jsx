
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import {
  CheckCircle2,
  Circle,
  LockKeyhole,
  BookOpen,
  Clock
} from 'lucide-react';

import PageHeader from '../components/PageHeader';

import {
  getLearningProgress,
  updateSelectedCareer,
  updateRoadmapProgress
} from '../services/api';

const roadmapData = {
  'Frontend Developer': [
    {
      title: 'Web Development Basics',
      desc: 'Understand how websites work and learn the fundamentals.',
      skills: ['HTML', 'CSS', 'JavaScript'],
      duration: '2 weeks'
    },
    {
      title: 'Responsive Web Design',
      desc: 'Learn to create attractive and responsive websites.',
      skills: ['CSS', 'Bootstrap'],
      duration: '2 weeks'
    },
    {
      title: 'JavaScript Development',
      desc: 'Learn functions, arrays, DOM manipulation and ES6.',
      skills: ['JavaScript'],
      duration: '3 weeks'
    },
    {
      title: 'React Development',
      desc: 'Build interactive user interfaces using React.',
      skills: ['React.js', 'Components', 'Hooks'],
      duration: '3 weeks'
    },
    {
      title: 'Frontend Portfolio Project',
      desc: 'Create and deploy a complete frontend project.',
      skills: ['React.js', 'Git', 'Deployment'],
      duration: '2 weeks'
    }
  ],

  'Backend Developer': [
    {
      title: 'Programming Fundamentals',
      desc: 'Understand programming concepts and problem-solving.',
      skills: ['JavaScript', 'Python'],
      duration: '2 weeks'
    },
    {
      title: 'Node.js Fundamentals',
      desc: 'Learn server-side JavaScript development.',
      skills: ['Node.js'],
      duration: '2 weeks'
    },
    {
      title: 'Express and REST APIs',
      desc: 'Create backend routes and REST APIs.',
      skills: ['Express.js', 'REST APIs'],
      duration: '2 weeks'
    },
    {
      title: 'Database Management',
      desc: 'Learn to store and retrieve application data.',
      skills: ['MongoDB', 'SQL'],
      duration: '3 weeks'
    },
    {
      title: 'Backend Development Project',
      desc: 'Build a complete backend application.',
      skills: ['Node.js', 'Express.js', 'Database'],
      duration: '3 weeks'
    }
  ],

  'Data Analyst': [
    {
      title: 'Data Analysis Fundamentals',
      desc: 'Understand data and basic analytical concepts.',
      skills: ['Data Fundamentals', 'Excel'],
      duration: '2 weeks'
    },
    {
      title: 'Advanced Excel',
      desc: 'Learn formulas, charts and pivot tables.',
      skills: ['Excel', 'Pivot Tables'],
      duration: '2 weeks'
    },
    {
      title: 'SQL and Databases',
      desc: 'Retrieve and manage data using SQL queries.',
      skills: ['SQL', 'Database'],
      duration: '3 weeks'
    },
    {
      title: 'Python for Data Analysis',
      desc: 'Analyze datasets using Python libraries.',
      skills: ['Python', 'Pandas'],
      duration: '3 weeks'
    },
    {
      title: 'Data Visualization Project',
      desc: 'Create dashboards and present useful insights.',
      skills: ['Power BI', 'Excel', 'SQL'],
      duration: '2 weeks'
    }
  ],

  'UI/UX Designer': [
    {
      title: 'Design Fundamentals',
      desc: 'Learn colours, typography and design principles.',
      skills: ['Design Principles', 'Typography'],
      duration: '2 weeks'
    },
    {
      title: 'User Research',
      desc: 'Understand user needs and behaviour.',
      skills: ['User Research', 'User Personas'],
      duration: '2 weeks'
    },
    {
      title: 'Wireframing',
      desc: 'Create layouts and basic screen structures.',
      skills: ['Wireframes', 'Layouts'],
      duration: '2 weeks'
    },
    {
      title: 'Figma and Prototyping',
      desc: 'Design interfaces and interactive prototypes.',
      skills: ['Figma', 'Prototyping'],
      duration: '3 weeks'
    },
    {
      title: 'Design Portfolio Project',
      desc: 'Create a complete UI/UX case study.',
      skills: ['Figma', 'Presentation'],
      duration: '2 weeks'
    }
  ],

  'Software Tester': [
    {
      title: 'Software Testing Fundamentals',
      desc: 'Understand software testing and SDLC concepts.',
      skills: ['Testing Basics', 'SDLC'],
      duration: '2 weeks'
    },
    {
      title: 'Manual Testing',
      desc: 'Learn test cases, test scenarios and bug reporting.',
      skills: ['Manual Testing', 'Test Cases'],
      duration: '2 weeks'
    },
    {
      title: 'Database Testing',
      desc: 'Verify application data using database queries.',
      skills: ['SQL', 'Database Testing'],
      duration: '2 weeks'
    },
    {
      title: 'Automation Testing',
      desc: 'Automate test cases using testing tools.',
      skills: ['Selenium', 'Java'],
      duration: '3 weeks'
    },
    {
      title: 'Testing Project',
      desc: 'Test an application and prepare a testing report.',
      skills: ['Manual Testing', 'Selenium'],
      duration: '2 weeks'
    }
  ],

  'Business Analyst': [
    {
      title: 'Business Analysis Fundamentals',
      desc: 'Understand business analysis, its role and responsibilities.',
      skills: ['Business Analysis', 'Communication'],
      duration: '2 weeks'
    },
    {
      title: 'Excel for Business Analysis',
      desc: 'Analyze business data using formulas, charts and reports.',
      skills: ['Excel', 'Data Analysis'],
      duration: '2 weeks'
    },
    {
      title: 'SQL and Database Basics',
      desc: 'Learn to retrieve and analyze information from databases.',
      skills: ['SQL', 'Database'],
      duration: '2 weeks'
    },
    {
      title: 'Requirement Gathering',
      desc: 'Understand stakeholder needs and document requirements.',
      skills: ['Requirement Gathering', 'Communication'],
      duration: '2 weeks'
    },
    {
      title: 'Business Documentation',
      desc: 'Prepare business requirement documents and process flows.',
      skills: ['BRD', 'FRD', 'Flowcharts'],
      duration: '2 weeks'
    },
    {
      title: 'Business Analyst Project',
      desc: 'Complete a business case study and present recommendations.',
      skills: ['Excel', 'SQL', 'Documentation'],
      duration: '3 weeks'
    }
  ]
};

function Roadmap() {
  const location = useLocation();

  const selectedCareer = location.state?.career?.title;

  const [careerTitle, setCareerTitle] = useState(
    selectedCareer ||
    localStorage.getItem('skillspring_selected_career') ||
    'Frontend Developer'
  );

  const [completedSteps, setCompletedSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const steps = roadmapData[careerTitle] || roadmapData['Frontend Developer'];

  useEffect(() => {
    let active = true;

    const loadProgress = async () => {
      try {
        setLoading(true);
        setError('');

        let career = selectedCareer;

        if (career) {
          await updateSelectedCareer(career);
        } else {
          const result = await getLearningProgress();
          career = result.learning.selectedCareer;
        }

        const validCareer = roadmapData[career]
          ? career
          : 'Frontend Developer';

        if (active) {
          setCareerTitle(validCareer);
          localStorage.setItem(
            'skillspring_selected_career',
            validCareer
          );
        }

        if (career && !roadmapData[career]) {
          await updateSelectedCareer(validCareer);
        }

        const result = await getLearningProgress();

        let stages = result.learning.completedStages || [];

        // Migrate previously saved local progress if MongoDB has none.
        const oldKey = `skillspring_progress_${validCareer}`;
        const oldProgress = JSON.parse(
          localStorage.getItem(oldKey) || '{}'
        );

        if (stages.length === 0 && Object.keys(oldProgress).length > 0) {
          stages = Object.keys(oldProgress)
            .filter(index => oldProgress[index])
            .map(Number);

          await updateRoadmapProgress(stages);
        }

        if (active) {
          setCompletedSteps(stages);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load roadmap progress.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProgress();

    return () => {
      active = false;
    };
  }, [selectedCareer]);

  const toggleStep = async (index) => {
    const updated = completedSteps.includes(index)
      ? completedSteps.filter(stage => stage !== index)
      : [...completedSteps, index].sort((a, b) => a - b);

    try {
      setSaving(true);
      setError('');

      await updateRoadmapProgress(updated);

      setCompletedSteps(updated);
    } catch (err) {
      setError(err.message || 'Unable to save your progress.');
    } finally {
      setSaving(false);
    }
  };

  const completed = completedSteps.length;

  const progress = steps.length
    ? Math.round((completed / steps.length) * 100)
    : 0;

  return (
    <div className="page">

      <PageHeader
        tag="YOUR LEARNING JOURNEY"
        title={`${careerTitle} Roadmap`}
        description={`Follow your personalized ${careerTitle} learning journey.`}
      />

      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}

      <section className="roadmap-overview panel">

        <div>
          <span className="muted-label">
            YOUR ROADMAP PROGRESS
          </span>

          <h2>
            {loading ? '...' : `${progress}%`}
            <small> completed</small>
          </h2>

          <p>
            {completed} of {steps.length} learning stages completed
          </p>
        </div>

        <div
          className="roadmap-progress-circle"
          style={{ '--progress': `${progress * 3.6}deg` }}
        >
          <strong>{loading ? '...' : `${progress}%`}</strong>
        </div>

      </section>

      <div className="section-title">
        <div>
          <h2>Your learning journey</h2>
          <p>Complete each stage to move forward.</p>
        </div>
      </div>

      {loading ? (
        <p>Loading your roadmap...</p>
      ) : (
        <div className="roadmap-list">

          {steps.map((step, index) => {
            const isCompleted = completedSteps.includes(index);

            const isInProgress =
              !isCompleted &&
              steps.slice(0, index).every((_, previousIndex) =>
                completedSteps.includes(previousIndex)
              );

            const status = isCompleted
              ? 'Completed'
              : isInProgress
                ? 'In Progress'
                : 'Upcoming';

            return (
              <article
                className={`roadmap-step ${status.toLowerCase().replace(' ', '-')}`}
                key={step.title}
              >

                <div className="timeline-marker">
                  {isCompleted ? (
                    <CheckCircle2 />
                  ) : isInProgress ? (
                    <Circle />
                  ) : (
                    <LockKeyhole />
                  )}
                </div>

                <div className="roadmap-card">

                  <div className="roadmap-card-head">
                    <span>
                      STEP {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className={`status-pill ${status.toLowerCase().replace(' ', '-')}`}>
                      {status}
                    </span>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.desc}</p>

                  <div className="tag-list">
                    {step.skills.map(skill => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className="roadmap-card-foot">
                    <span>
                      <BookOpen size={15} />
                      {' '}{step.skills.length} learning topics
                    </span>

                    <span>
                      <Clock size={15} />
                      {' '}{step.duration}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="card-action"
                    onClick={() => toggleStep(index)}
                    disabled={saving}
                  >
                    {isCompleted
                      ? 'Mark as Incomplete'
                      : 'Mark as Complete'}

                    {isCompleted
                      ? <Circle size={16} />
                      : <CheckCircle2 size={16} />}
                  </button>

                </div>
              </article>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default Roadmap;
