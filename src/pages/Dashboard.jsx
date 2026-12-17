import { useEffect, useState } from 'react';

import {
  BookOpen,
  Target,
  Award,
  TrendingUp,
  ArrowRight,
  Palette,
  Database,
  Globe,
  CalendarCheck,
  Flame,
  GraduationCap,
  Clock,
  CheckCircle2
} from 'lucide-react';

import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import {
  getCurrentUser,
  getLearningProgress
} from '../services/api';

// NUMBER OF STAGES IN EACH ROADMAP
const roadmapTotals = {
  'Frontend Developer': 5,
  'Backend Developer': 5,
  'Data Analyst': 5,
  'UI/UX Designer': 5,
  'Software Tester': 5,
  'Business Analyst': 6
};

// WEEKLY TASKS
const tasks = [
  {
    title: 'JavaScript Fundamentals',
    description: 'Practice functions and arrays.',
    time: '30 min',
    number: '01'
  },
  {
    title: 'React Components',
    description: 'Learn props and component structure.',
    time: '45 min',
    number: '02'
  },
  {
    title: 'Build a Mini Project',
    description: 'Apply your learning practically.',
    time: '1 hour',
    number: '03'
  }
];

// LEARNING PATHS
const learningPaths = [
  {
    title: 'Frontend Development',
    description: 'Build beautiful and responsive websites.',
    skills: 'HTML • CSS • JavaScript • React',
    icon: Globe,
    className: 'frontend'
  },
  {
    title: 'UI/UX Design',
    description: 'Create attractive and user-friendly designs.',
    skills: 'Figma • Wireframes • Prototyping',
    icon: Palette,
    className: 'design'
  },
  {
    title: 'Backend Development',
    description: 'Build powerful server-side applications.',
    skills: 'Node.js • Express • Database',
    icon: Database,
    className: 'backend'
  }
];

function Dashboard() {
  const [userName, setUserName] = useState('Student');

  const [roadmap, setRoadmap] = useState({
    career: 'Frontend Developer',
    total: 5,
    completed: 0,
    percentage: 0,
    completedStages: []
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // FETCH USER AND LEARNING PROGRESS FROM MONGODB
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError('');

        const [userResponse, learningResponse] = await Promise.all([
          getCurrentUser(),
          getLearningProgress()
        ]);

        // USER DATA
        const user = userResponse.user || userResponse;

        setUserName(user.name || user.fullName || 'Student');

        // LEARNING DATA
        const learning =
          learningResponse.learning || learningResponse;

        const career =
          learning.selectedCareer || 'Frontend Developer';

        const total =
          learning.totalStages || roadmapTotals[career] || 5;

        const completedStages =
          Array.isArray(learning.completedStages)
            ? learning.completedStages
            : [];

        const completed =
          learning.completedStagesCount ?? completedStages.length;

        const percentage =
          learning.percentage ??
          Math.round((completed / total) * 100);

        setRoadmap({
          career,
          total,
          completed,
          percentage,
          completedStages
        });

      } catch (err) {
        console.error('Dashboard loading error:', err);
        setError(err.message || 'Unable to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="page">

      <PageHeader
        tag="YOUR LEARNING SPACE"
        title={`Welcome back, ${loading ? 'Student' : userName}! 👋`}
        description="Keep learning, stay consistent and move closer to your career goals."
      />

      {error && (
        <div className="panel" style={{ padding: '15px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      {/* WELCOME BANNER */}
      <section className="welcome-banner">
        <div className="welcome-banner-content">

          <span className="banner-label">
            YOUR PERSONAL LEARNING JOURNEY
          </span>

          <h2>
            Every skill you learn brings you one step closer.
          </h2>

          <p>
            Your selected career: <strong>{roadmap.career}</strong>
            <br />
            You have completed {roadmap.percentage}% of your learning journey.
          </p>

          <Link to="/roadmap" className="primary-button">
            Continue Learning
            <ArrowRight size={17} />
          </Link>

        </div>

        <div className="banner-art">
          <div className="graduation-art">
            <GraduationCap size={90} strokeWidth={1.4} />
          </div>
        </div>
      </section>

      {/* DYNAMIC STATISTICS */}
      <section className="stats-grid">

        <StatCard
          icon={BookOpen}
          label="Total Stages"
          value={String(roadmap.total).padStart(2, '0')}
          description="Stages in your selected roadmap"
        />

        <StatCard
          icon={Award}
          label="Completed"
          value={String(roadmap.completed).padStart(2, '0')}
          description="Successfully completed stages"
        />

        <StatCard
          icon={Target}
          label="Remaining"
          value={String(
            Math.max(roadmap.total - roadmap.completed, 0)
          ).padStart(2, '0')}
          description="Stages left to complete"
        />

        <StatCard
          icon={TrendingUp}
          label="Overall Progress"
          value={`${roadmap.percentage}%`}
          description="Your current roadmap progress"
        />

      </section>

      {/* SKILLS AND WEEKLY FOCUS */}
      <section className="dashboard-columns">

        {/* DYNAMIC ROADMAP PROGRESS */}
        <div className="panel">

          <div className="panel-heading">
            <div>
              <h3>Skills Development</h3>
              <p>{roadmap.career} learning progress</p>
            </div>

            <span className="soft-icon">
              <TrendingUp size={21} />
            </span>
          </div>

          <div className="overall-progress">
            <div>
              <strong>Overall Progress</strong>
              <b>{roadmap.percentage}%</b>
            </div>

            <div className="progress-track">
              <div
                className="progress-value"
                style={{ width: `${roadmap.percentage}%` }}
              />
            </div>
          </div>

          <div className="skill-list">

            {Array.from({ length: roadmap.total }, (_, index) => {
              const completed = roadmap.completedStages.includes(index);

              return (
                <div className="skill-row" key={index}>
                  <div>
                    <span>Learning Stage {index + 1}</span>
                    <strong>{completed ? '100%' : '0%'}</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className={`progress-value ${completed ? 'blue' : ''}`}
                      style={{
                        width: completed ? '100%' : '0%'
                      }}
                    />
                  </div>
                </div>
              );
            })}

          </div>

          <Link to="/roadmap" className="text-link">
            View My Roadmap
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* WEEKLY FOCUS */}
        <div className="panel">

          <div className="panel-heading">
            <div>
              <h3>Weekly Focus</h3>
              <p>Recommended tasks for this week</p>
            </div>

            <span className="soft-icon">
              <CalendarCheck size={21} />
            </span>
          </div>

          <div className="task-list">
            {tasks.map(task => (
              <div className="task-item" key={task.number}>

                <span className="task-number">
                  {task.number}
                </span>

                <div className="task-copy">
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>

                  <small>
                    <Clock size={12} />
                    {' '}{task.time}
                  </small>
                </div>

              </div>
            ))}
          </div>

          <Link to="/roadmap" className="text-link">
            Explore Roadmap
            <ArrowRight size={16} />
          </Link>

        </div>

      </section>

      {/* LEARNING PATHS */}
      <section className="section-block">

        <div className="section-title">
          <div>
            <h2>Explore Learning Paths</h2>
            <p>Choose a direction and start learning.</p>
          </div>

          <Link to="/careers" className="text-link">
            Explore More
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="path-grid">

          {learningPaths.map(path => {
            const Icon = path.icon;

            return (
              <article className="path-card" key={path.title}>

                <div className={`path-icon ${path.className}`}>
                  <Icon size={25} />
                </div>

                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <span>{path.skills}</span>

                <Link to="/careers">
                  Explore Path
                  <ArrowRight size={15} />
                </Link>

              </article>
            );
          })}

        </div>
      </section>

      {/* MOTIVATION SECTION */}
      <section className="motivation-card">

        <Flame size={28} />

        <div>
          <h3>Consistency creates progress!</h3>
          <p>
            Spend a little time learning every day.
            Your future self will thank you.
          </p>
        </div>

        <CheckCircle2 size={24} />

      </section>

    </div>
  );
}

// STATISTICS CARD COMPONENT
function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="stat-card">

      <div className="stat-top">
        <span className="stat-icon">
          <Icon size={21} />
        </span>

        <span className="stat-trend">
          ↗
        </span>
      </div>

      <h2>{value}</h2>
      <strong>{label}</strong>
      <p>{description}</p>

    </div>
  );
}

export default Dashboard;