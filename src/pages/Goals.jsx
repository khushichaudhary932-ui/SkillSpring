import { useEffect, useState } from 'react';

import {
  Target,
  Trophy,
  Plus,
  CheckCircle2
} from 'lucide-react';

import PageHeader from '../components/PageHeader';

import {
  getLearningProgress,
  addLearningGoal,
  updateLearningGoal
} from '../services/api';

function Goals() {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // FETCH SAVED GOALS FROM MONGODB
  useEffect(() => {
    const fetchGoals = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await getLearningProgress();

        const learning = response.learning || response;

        setGoals(learning.goals || []);

      } catch (err) {
        console.error('Goals loading error:', err);
        setError(err.message || 'Unable to load your goals.');
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, []);

  // ADD A NEW GOAL
  const addGoal = async () => {
    if (!newGoal.trim() || saving) return;

    try {
      setSaving(true);
      setError('');

      const response = await addLearningGoal({
        title: newGoal.trim(),
        description: 'Your new learning goal.'
      });

      const learning = response.learning || response;

      // Update goals using the latest backend response
      setGoals(learning.goals || []);

      setNewGoal('');

    } catch (err) {
      console.error('Add goal error:', err);
      setError(err.message || 'Unable to add your goal.');
    } finally {
      setSaving(false);
    }
  };

  // MARK GOAL AS COMPLETED OR ACTIVE
  const toggleGoal = async (goal) => {
    try {
      setError('');

      const response = await updateLearningGoal(
        goal._id,
        !goal.completed
      );

      const learning = response.learning || response;

      setGoals(learning.goals || []);

    } catch (err) {
      console.error('Update goal error:', err);
      setError(err.message || 'Unable to update your goal.');
    }
  };

  const completedGoals = goals.filter(goal => goal.completed).length;

  return (
    <div className="page">

      <PageHeader
        tag="STAY MOTIVATED"
        title="Goals & Achievements"
        description="Set targets and celebrate your learning milestones."
      />

      {error && (
        <div className="panel" style={{ padding: '15px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      {/* ADD NEW GOAL */}
      <section className="goal-add-panel panel">

        <div>
          <h3>Set a new goal</h3>
          <p>Choose your next learning milestone.</p>
        </div>

        <div className="goal-add-form">

          <input
            value={newGoal}
            onChange={e => setNewGoal(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') addGoal();
            }}
            placeholder="Enter a learning goal..."
          />

          <button
            onClick={addGoal}
            className="primary-button"
            disabled={saving || !newGoal.trim()}
          >
            <Plus size={17} />
            {saving ? 'Adding...' : 'Add Goal'}
          </button>

        </div>

      </section>

      {/* GOALS HEADING */}
      <div className="section-title">
        <div>
          <h2>Your active goals</h2>
          <p>
            {completedGoals} of {goals.length} goals completed.
          </p>
        </div>
      </div>

      {/* GOALS LIST */}
      {loading ? (
        <p>Loading your goals...</p>
      ) : goals.length === 0 ? (
        <section className="panel" style={{ padding: '25px' }}>
          <p>You haven't added any goals yet. Add your first learning goal above!</p>
        </section>
      ) : (

        <div className="goal-grid">

          {goals.map(goal => (
            <article
              className="goal-card"
              key={goal._id}
              style={{
                opacity: goal.completed ? 0.75 : 1
              }}
            >

              <span className="goal-icon">
                <Target size={24} />
              </span>

              <h3>{goal.title}</h3>

              <p>
                {goal.description || 'Your learning milestone.'}
              </p>

              <div className="goal-progress-label">
                <span>Progress</span>
                <strong>{goal.completed ? '100%' : '0%'}</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-value"
                  style={{
                    width: goal.completed ? '100%' : '0%'
                  }}
                />
              </div>

              <button
                type="button"
                className="primary-button"
                style={{ marginTop: '15px' }}
                onClick={() => toggleGoal(goal)}
              >
                <CheckCircle2 size={17} />

                {goal.completed
                  ? 'Mark as Active'
                  : 'Mark as Completed'}
              </button>

            </article>
          ))}

        </div>
      )}

      {/* ACHIEVEMENT BANNER */}
      <div className="achievement-banner">

        <Trophy size={34} />

        <div>
          <h2>Your next achievement is waiting!</h2>
          <p>
            Keep learning and complete your goals. Every milestone counts.
          </p>
        </div>

        <CheckCircle2 size={28} />

      </div>

    </div>
  );
}

export default Goals;