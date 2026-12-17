import { useEffect, useState } from 'react';

import {
  TrendingUp,
  Award,
  BookOpen
} from 'lucide-react';

import PageHeader from '../components/PageHeader';
import { getLearningProgress } from '../services/api';

function Progress() {
  const [learning, setLearning] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // FETCH LEARNING PROGRESS FROM MONGODB
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await getLearningProgress();

        const learningData =
          response.learning || response;

        setLearning(learningData);

      } catch (err) {
        console.error('Progress loading error:', err);
        setError(err.message || 'Unable to load your progress.');
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <PageHeader
          tag="YOUR ACHIEVEMENTS"
          title="My Progress"
          description="Monitor your learning progress and completed skills."
        />
        <p>Loading your learning progress...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <PageHeader
          tag="YOUR ACHIEVEMENTS"
          title="My Progress"
          description="Monitor your learning progress and completed skills."
        />
        <div className="panel" style={{ padding: '20px' }}>
          {error}
        </div>
      </div>
    );
  }

  const career = learning?.selectedCareer || 'Frontend Developer';

  const total = learning?.totalStages || 0;

  const completedStages = Array.isArray(learning?.completedStages)
    ? learning.completedStages
    : [];

  const completed = learning?.completedStagesCount ?? completedStages.length;

  const overall = learning?.percentage ??
    (total > 0 ? Math.round((completed / total) * 100) : 0);

  const data = Array.from({ length: total }, (_, index) => {
    const isCompleted = completedStages.includes(index);

    return {
      name: `Learning Stage ${index + 1}`,
      status: isCompleted ? 'Completed' : 'Not Completed',
      value: isCompleted ? 100 : 0
    };
  });

  return (
    <div className="page">

      <PageHeader
        tag="YOUR ACHIEVEMENTS"
        title="My Progress"
        description="Monitor your learning progress and completed skills."
      />

      {/* PROGRESS STATISTICS */}
      <div className="progress-stats">

        <div className="progress-highlight panel">
          <span className="muted-label">
            OVERALL CAREER PROGRESS
          </span>

          <h2>{overall}%</h2>

          <div className="progress-track">
            <div
              className="progress-value"
              style={{ width: `${overall}%` }}
            />
          </div>

          <p>
            Your selected career: <strong>{career}</strong>
            <br />
            Keep learning to reach your next milestone.
          </p>
        </div>

        <div className="mini-stat panel">
          <span className="stat-icon">
            <Award />
          </span>

          <h3>{completed}</h3>
          <p>Completed Skills</p>
        </div>

        <div className="mini-stat panel">
          <span className="stat-icon">
            <BookOpen />
          </span>

          <h3>{total}</h3>
          <p>Total Skills</p>
        </div>

      </div>

      {/* SKILL PROGRESS REPORT */}
      <section className="panel progress-report">

        <div className="panel-heading">
          <div>
            <h3>Skill Progress Report</h3>
            <p>Your individual learning performance</p>
          </div>

          <TrendingUp color="#7542d8" />
        </div>

        {data.length === 0 ? (
          <p>No learning stages available yet.</p>
        ) : (
          data.map(skill => (
            <div className="report-row" key={skill.name}>

              <div>
                <strong>{skill.name}</strong>
                <span>
                  {skill.status} · {skill.value}%
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-value"
                  style={{ width: `${skill.value}%` }}
                />
              </div>

            </div>
          ))
        )}

      </section>

    </div>
  );
}

export default Progress;