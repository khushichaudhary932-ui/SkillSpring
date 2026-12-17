
import { useState } from 'react';
import { ClipboardCheck, CheckCircle2, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const skillNames = ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React.js', 'Node.js', 'Express.js', 'SQL', 'Python', 'Git'];

function SkillAssessment() {
  const [levels, setLevels] = useState({});

  const assessed = Object.values(levels).filter(Boolean).length;
  const percentage = Math.round((assessed / skillNames.length) * 100);

  return (
    <div className="page">
      <PageHeader tag="KNOW YOURSELF" title="Skill Assessment" description="Evaluate your current knowledge and identify areas to improve." />

      <section className="assessment-summary panel">
        <div className="summary-icon"><ClipboardCheck size={25} /></div>
        <div className="summary-content">
          <h3>Your Skill Assessment</h3>
          <p>{assessed} out of {skillNames.length} skills assessed</p>
          <div className="progress-track"><div className="progress-value" style={{ width: `${percentage}%` }} /></div>
        </div>
        <strong>{percentage}%</strong>
      </section>

      <div className="section-title"><div><h2>Evaluate your skills</h2><p>Select the level that best describes your current knowledge.</p></div></div>

      <div className="assessment-grid">
        {skillNames.map((skill, index) => (
          <div className="assessment-card" key={skill}>
            <div className="assessment-card-head">
              <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
              {levels[skill] && <CheckCircle2 size={20} color="#25a879" />}
            </div>
            <h3>{skill}</h3>
            <p>Choose your current knowledge level.</p>
            <select value={levels[skill] || ''} onChange={e => setLevels({ ...levels, [skill]: e.target.value })}>
              <option value="">Select Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        ))}
      </div>

      <div className="motivation-card"><Sparkles size={25} /><div><h3>Honest assessment, better roadmap!</h3><p>Your selections can help you identify what to learn next.</p></div></div>
    </div>
  );
}

export default SkillAssessment;
